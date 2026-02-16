"use server";

import {
  AuthSchema,
  ApplicantLoginSchema,
  InternalLoginSchema,
} from "../schemas/user.schema";
import { UserService } from "../services/UserService";
import { signIn } from "../auth";
import { AuthError } from "next-auth";

export async function signUpAction(values: unknown) {
  const validatedFields = AuthSchema.safeParse(values);

  if (!validatedFields.success) {
    return { error: "Invalid data provided." };
  }

  try {
    await UserService.createUser(validatedFields.data);

    return { success: true };
  } catch (error: unknown) {
    //  Handle duplicate email (Prisma P2002)
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      (error as any).code === "P2002"
    ) {
      return { error: "Email already exists. Please login instead." };
    }

    //  Generic fallback
    return { error: "Something went wrong. Please try again." };
  }
}
export async function loginAction(
  values: unknown,
  role: "applicant" | "admin",
) {
  // 1. Validate with role-specific schema
  const schema = role === "admin" ? InternalLoginSchema : ApplicantLoginSchema;
  const validatedFields = schema.safeParse(values);

  if (!validatedFields.success) {
    // Return the specific Zod error message (e.g., "Institutional account detected...")
    return {
      error:
        validatedFields.error.flatten().fieldErrors.email?.[0] ||
        "Invalid input.",
    };
  }

  try {
    const result = await signIn("credentials", {
      email: validatedFields.data.email,
      password: validatedFields.data.password,
      redirect: false,
    });

    if (result?.error) {
      return { error: "Invalid email or password." };
    }

    return { success: true };
  } catch (error) {
    if (error instanceof AuthError) return { error: "Authentication failed." };
    throw error;
  }
}
