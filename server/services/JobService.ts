import { prisma } from "@/lib/prisma";
import { UserRole, JobStatus } from "@/lib/generated/prisma/client";
import { JobOpeningInput } from "../schemas/job.schema";

export class JobService {
  //  VIEW LOGIC
  static async getJobsForUser(user?: {
    role: UserRole;
    departmentId?: string | null;
  }) {
    const where: any = {};

    // Applicants see only PUBLISHED
    if (!user || user.role === "APPLICANT") {
      where.status = JobStatus.PUBLISHED;
    }

    return prisma.jobOpening.findMany({
      where,
      include: { department: true },
      orderBy: { createdAt: "desc" },
    });
  }

  //  AUTHORIZATION LOGIC
  static async authorizeJobAction(
    jobId: string,
    user: { role: UserRole; departmentId?: string | null },
  ) {
    if (user.role === "ADMIN") return true;

    if (user.role === "HOD") {
      const job = await prisma.jobOpening.findUnique({
        where: { id: jobId },
        select: { departmentId: true },
      });

      // Strict comparison: Ensure both are strings and exist
      return (
        !!job && !!user.departmentId && job.departmentId === user.departmentId
      );
    }

    return false;
  }

  //  CREATE
  static async createJob(data: JobOpeningInput, userId: string) {
    const { id, qualifications, ...rest } = data;

    return prisma.jobOpening.create({
      data: {
        ...rest,
        deadline: new Date(data.deadline), // Ensure Date object
        requirements: JSON.stringify(qualifications), // Map array to string
        createdBy: userId,
        // The 'rest' spread handles title, position, location,
        // specialization, description, status, and departmentId
      },
    });
  }

  //  UPDATE
  static async updateJob(jobId: string, data: JobOpeningInput) {
    const { id, qualifications, ...rest } = data;

    return prisma.jobOpening.update({
      where: { id: jobId },
      data: {
        ...rest,
        deadline: new Date(data.deadline), // Ensure Date object
        requirements: JSON.stringify(qualifications), // Map array to string
      },
    });
  }

  //  DELETE
  static async deleteJob(jobId: string) {
    return prisma.jobOpening.delete({
      where: { id: jobId },
    });
  }
}
