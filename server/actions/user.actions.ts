"use server";

import { auth } from "@/server/auth";
import { UserService } from "../services/UserService";
import { revalidatePath } from "next/cache";

//  Middleware-like check for Admin actions
async function ensureAdmin() {
  const session = await auth();
  if (session?.user?.role !== "ADMIN") {
    throw new Error("Unauthorized: Only Admins can manage users.");
  }
  return session;
}

export async function deleteUserAction(userId: string) {
  try {
    await ensureAdmin();
    // Prevent self-deletion
    const session = await auth();
    if (session?.user?.id === userId)
      return { error: "You cannot delete your own account." };

    await UserService.deleteUser(userId);
    revalidatePath("/admin/users");
    return { success: true };
  } catch (error: any) {
    return { error: error.message };
  }
}

export async function updateUserAction(userId: string, data: any) {
  try {
    await ensureAdmin();
    await UserService.updateUser(userId, data);
    revalidatePath("/admin/users");
    return { success: true };
  } catch (error: any) {
    return { error: error.message };
  }
}
