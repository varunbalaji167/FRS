import { prisma } from "../../lib/prisma";
import bcrypt from "bcryptjs";
import { RegisterInput } from "../schemas/user.schema";

export class UserService {
  static async createUser(data: RegisterInput) {
    const passwordHash = await bcrypt.hash(data.password, 10);
    return await prisma.user.create({
      data: {
        email: data.email,
        passwordHash,
        role: "APPLICANT",
      },
    });
  }

  static async createInternalUser(data: {
    email: string;
    role: "HOD" | "ADMIN";
    departmentId?: string;
  }) {
    // Generate a default temp password if not provided
    const tempPassword = `IITI@${Math.floor(1000 + Math.random() * 9000)}`;
    const passwordHash = await bcrypt.hash(tempPassword, 10);

    return await prisma.user.create({
      data: {
        email: data.email,
        passwordHash,
        role: data.role,
        departmentId: data.departmentId,
      },
    });
  }

  // NEW: Update User Logic
  static async updateUser(
    userId: string,
    data: { role?: "HOD" | "ADMIN"; departmentId?: string | null },
  ) {
    return await prisma.user.update({
      where: { id: userId },
      data: {
        role: data.role,
        departmentId: data.departmentId,
      },
    });
  }

  // NEW: Delete User Logic
  static async deleteUser(userId: string) {
    return await prisma.user.delete({
      where: { id: userId },
    });
  }
}
