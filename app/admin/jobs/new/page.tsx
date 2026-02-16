import { prisma } from "@/lib/prisma";
import { JobForm } from "@/components/admin/jobs/job-modal";
import { Separator } from "@/components/ui/separator";
import { Briefcase } from "lucide-react";
import { auth } from "@/server/auth";
import { redirect } from "next/navigation";

export default async function NewJobPage() {
  const session = await auth();

  if (!session?.user || session.user.role === "APPLICANT") {
    redirect("/login");
  }

  const departments = await prisma.department.findMany({
    orderBy: { name: "asc" },
  });

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-5xl px-6 py-10 space-y-8">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
            <Briefcase className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">Create Faculty Opening</h1>
            <p className="text-muted-foreground text-sm">
              Publish a new recruitment position.
            </p>
          </div>
        </div>

        <Separator />

        <div className="rounded-xl border bg-card p-8 shadow-sm">
          <JobForm departments={departments} />
        </div>
      </div>
    </div>
  );
}
