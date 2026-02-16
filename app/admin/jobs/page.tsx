import { JobService } from "@/server/services/JobService";
import { auth } from "@/server/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PlusCircle, Edit, Trash2, Briefcase } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { deleteJobAction } from "@/server/actions/job.actions";

export default async function JobsListingPage() {
  const session = await auth();
  if (!session?.user || session.user.role === "APPLICANT") redirect("/login");

  const jobs = await JobService.getJobsForUser(session.user);
  const user = session.user;

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-7xl px-8 py-10 space-y-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
              <Briefcase className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">Faculty Openings</h1>
              <p className="text-muted-foreground text-sm">
                Manage institutional recruitment positions.
              </p>
            </div>
          </div>
          <Button asChild>
            <Link href="/admin/jobs/new">
              <PlusCircle className="mr-2 h-4 w-4" /> Add New Job
            </Link>
          </Button>
        </div>

        <div className="rounded-xl border bg-card shadow-sm overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Deadline</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {jobs.map((job) => {
                const canModify =
                  user.role === "ADMIN" ||
                  (user.role === "HOD" &&
                    user.departmentId === job.departmentId);

                return (
                  <TableRow key={job.id}>
                    <TableCell>
                      <div className="font-medium">{job.title}</div>
                      <div className="text-xs text-muted-foreground">
                        {job.position}
                      </div>
                    </TableCell>
                    <TableCell>
                      {job.department.code} — {job.department.name}
                    </TableCell>
                    <TableCell>
                      {new Date(job.deadline).toLocaleDateString("en-IN")}
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          job.status === "PUBLISHED" ? "default" : "secondary"
                        }
                      >
                        {job.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right space-x-2">
                      {canModify ? (
                        <>
                          <Button variant="ghost" size="icon" asChild>
                            <Link href={`/admin/jobs/edit/${job.id}`}>
                              <Edit className="h-4 w-4" />
                            </Link>
                          </Button>
                          <form
                            action={async () => {
                              "use server";
                              await deleteJobAction(job.id);
                            }}
                            className="inline"
                          >
                            <Button variant="ghost" size="icon">
                              <Trash2 className="h-4 w-4 text-destructive" />
                            </Button>
                          </form>
                        </>
                      ) : (
                        <span className="text-xs text-muted-foreground italic px-2">
                          Read-only
                        </span>
                      )}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
}
