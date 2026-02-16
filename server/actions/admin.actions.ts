"use server";

import { auth } from "@/server/auth";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { revalidatePath } from "next/cache";

export async function provisionUserAction(formData: {
  email: string;
  role: "ADMIN" | "HOD";
  departmentId?: string;
}) {
  const session = await auth();

  // Only ADMIN can provision users
  if (session?.user?.role !== "ADMIN") {
    return { error: "Forbidden: Only System Admins can provision new staff." };
  }

  try {
    // Prevent duplicate email
    const existingUser = await prisma.user.findUnique({
      where: { email: formData.email },
    });

    if (existingUser) {
      return { error: "User with this email already exists." };
    }

    let tempPassword = "";

    // If HOD → password = departmentName123
    if (formData.role === "HOD") {
      if (!formData.departmentId) {
        return { error: "Department is required for HOD." };
      }

      const department = await prisma.department.findUnique({
        where: { id: formData.departmentId },
      });

      if (!department) {
        return { error: "Invalid department." };
      }

      // Ensure only one HOD per department
      const existingHOD = await prisma.user.findFirst({
        where: {
          departmentId: formData.departmentId,
          role: "HOD",
        },
      });

      if (existingHOD) {
        return { error: "This department already has an HOD." };
      }

      tempPassword = `${department.name.toLowerCase()}123`;
    }

    // If ADMIN → password = emailPrefix123
    if (formData.role === "ADMIN") {
      const emailPrefix = formData.email.split("@")[0].toLowerCase();
      tempPassword = `${emailPrefix}12345678`;
    }

    const passwordHash = await bcrypt.hash(tempPassword, 10);

    await prisma.user.create({
      data: {
        email: formData.email,
        role: formData.role,
        departmentId: formData.role === "HOD" ? formData.departmentId : null,
        passwordHash,
      },
    });

    revalidatePath("/admin/users");

    // Admin will manually share this password
    return {
      success: true,
      tempPassword,
      message:
        "User created successfully. Share the temporary password securely.",
    };
  } catch (err) {
    console.error(err);
    return { error: "Failed to create user." };
  }
}
