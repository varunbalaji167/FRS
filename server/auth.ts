import NextAuth from "next-auth";
import { PrismaAdapter } from "@auth/prisma-adapter";
import Credentials from "next-auth/providers/credentials";
import Google from "next-auth/providers/google";
import { prisma } from "../lib/prisma";
import {
  ApplicantLoginSchema,
  InternalLoginSchema,
} from "./schemas/user.schema";
import bcrypt from "bcryptjs";
import { Adapter } from "next-auth/adapters";

export const { handlers, auth, signIn, signOut } = NextAuth({
  adapter: PrismaAdapter(prisma) as Adapter,
  session: { strategy: "jwt" },
  pages: { signIn: "/login" },
  callbacks: {
    async signIn({ user, account }) {
      if (account?.provider === "google") {
        const existingUser = await prisma.user.findUnique({
          where: { email: user.email! },
        });
        const isInstitutional = user.email?.endsWith("@iiti.ac.in");
        if (isInstitutional && !existingUser) return false;
      }
      return true;
    },

    async jwt({ token, user }) {
      // User object is only available on initial sign-in
      if (user) {
        token.role = (user as any).role;
        token.departmentId = (user as any).departmentId;
      }

      // If token exists but role/dept is missing (refreshing session), fetch from DB
      if (!token.role && token.sub) {
        const dbUser = await prisma.user.findUnique({
          where: { id: token.sub },
          select: { role: true, departmentId: true },
        });
        if (dbUser) {
          token.role = dbUser.role;
          token.departmentId = dbUser.departmentId;
        }
      }
      return token;
    },

    async session({ session, token }) {
      if (token.sub && session.user) {
        session.user.id = token.sub;
        session.user.role = token.role as "APPLICANT" | "HOD" | "ADMIN";
        // CRITICAL: This allows the frontend to see the HOD's department
        session.user.departmentId = token.departmentId as string;
      }
      return session;
    },
  },
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
      allowDangerousEmailAccountLinking: true,
      profile(profile) {
        return {
          id: profile.sub,
          name: profile.name,
          email: profile.email,
          image: profile.picture,
          role: "APPLICANT",
          // departmentId is usually null for new Google sign-ups
          departmentId: null,
        };
      },
    }),
    Credentials({
      async authorize(credentials) {
        const { email, password } = credentials as any;
        const schema = email.endsWith("@iiti.ac.in")
          ? InternalLoginSchema
          : ApplicantLoginSchema;
        const validated = schema.safeParse(credentials);
        if (!validated.success) return null;

        const user = await prisma.user.findUnique({
          where: { email },
          // Ensure we select the departmentId
          select: {
            id: true,
            email: true,
            role: true,
            departmentId: true,
            passwordHash: true,
          },
        });

        if (!user || !user.passwordHash) return null;

        const passwordsMatch = await bcrypt.compare(
          password,
          user.passwordHash,
        );
        if (!passwordsMatch) return null;

        return {
          id: user.id,
          email: user.email,
          role: user.role,
          departmentId: user.departmentId,
        };
      },
    }),
  ],
});
