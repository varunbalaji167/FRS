"use server";

import { auth } from "@/server/auth";
import { JobOpeningSchema } from "@/server/schemas/job.schema";
import { JobService } from "@/server/services/JobService";
import { revalidatePath } from "next/cache";

export async function upsertJobAction(values: unknown) {
  const session = await auth();
  if (!session?.user || session.user.role === "APPLICANT")
    return { error: "Unauthorized" };

  const validated = JobOpeningSchema.safeParse(values);
  if (!validated.success) return { error: "Invalid form data" };

  const data = validated.data;

  // Server-side enforcement: HOD must match their own department
  if (
    session.user.role === "HOD" &&
    data.departmentId !== session.user.departmentId
  ) {
    return { error: "HODs can only manage jobs for their own department." };
  }

  try {
    if (data.id) {
      const allowed = await JobService.authorizeJobAction(
        data.id,
        session.user,
      );
      if (!allowed) return { error: "Forbidden: Not your department's job." };
      await JobService.updateJob(data.id, data);
    } else {
      await JobService.createJob(data, session.user.id);
    }
    revalidatePath("/admin/jobs");
    return { success: true };
  } catch (error) {
    return { error: "Database error occurred." };
  }
}

export async function deleteJobAction(jobId: string) {
  const session = await auth();
  if (!session?.user) return { error: "Unauthorized" };

  const allowed = await JobService.authorizeJobAction(jobId, session.user);
  if (!allowed)
    return { error: "Forbidden: Cannot delete from other departments." };

  await JobService.deleteJob(jobId);
  revalidatePath("/admin/jobs");
  return { success: true };
}
