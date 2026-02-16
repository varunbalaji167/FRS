import { prisma } from "@/lib/prisma";
import { JobForm } from "@/components/admin/jobs/job-modal";
import { notFound, redirect } from "next/navigation";
import { Separator } from "@/components/ui/separator";
import { Briefcase } from "lucide-react";
import { auth } from "@/server/auth";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function EditJobPage({ params }: Props) {
  const session = await auth();
  if (!session?.user || session.user.role === "APPLICANT") redirect("/login");

  const { id } = await params;

  const job = await prisma.jobOpening.findUnique({
    where: { id: id },
  });

  if (!job) notFound();

  if (
    session.user.role === "HOD" &&
    job.departmentId !== session.user.departmentId
  ) {
    redirect("/admin/jobs");
  }

  const departments = await prisma.department.findMany({
    orderBy: { name: "asc" },
  });

  let qualifications: string[] = [""];
  try {
    qualifications = JSON.parse(job.requirements as string);
  } catch (e) {
    qualifications = [""];
  }

  const formattedJob = {
    ...job,
    deadline: job.deadline.toISOString().split("T")[0],
    qualifications: qualifications,
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-5xl px-6 py-10 space-y-8">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
            <Briefcase className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">Edit Faculty Opening</h1>
            <p className="text-muted-foreground text-sm">
              Update recruitment details for{" "}
              <span className="font-semibold">{job.title}</span>.
            </p>
          </div>
        </div>
        <Separator />
        <div className="rounded-xl border bg-card p-8 shadow-sm">
          <JobForm departments={departments} defaultValues={formattedJob} />
        </div>
      </div>
    </div>
  );
}
