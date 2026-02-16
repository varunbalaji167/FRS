"use server";

import { auth } from "@/server/auth";
import { prisma } from "@/lib/prisma";
import { ChangePasswordSchema } from "../schemas/settings.schema";
import bcrypt from "bcryptjs";

export async function changePasswordAction(values: unknown) {
  const session = await auth();
  if (!session?.user?.id) return { error: "Unauthorized" };

  const validatedFields = ChangePasswordSchema.safeParse(values);
  if (!validatedFields.success) return { error: "Invalid fields" };

  const { currentPassword, newPassword } = validatedFields.data;

  // 1. Fetch user from Layer 5
  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
  });

  // Handle Google OAuth users who don't have a password yet
  if (!user?.passwordHash) {
    return {
      error:
        "OAuth accounts must set a password via 'Forgot Password' flow first.",
    };
  }

  // 2. Verify Current Password
  const isMatch = await bcrypt.compare(currentPassword, user.passwordHash);
  if (!isMatch) return { error: "Incorrect current password" };

  // 3. Hash and Update
  const hashedNewPassword = await bcrypt.hash(newPassword, 10);
  await prisma.user.update({
    where: { id: user.id },
    data: { passwordHash: hashedNewPassword },
  });

  return { success: true };
}
