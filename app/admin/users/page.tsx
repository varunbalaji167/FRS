import { prisma } from "@/lib/prisma";
import { auth } from "@/server/auth";
import { redirect } from "next/navigation";
import { AddUserModal } from "@/components/admin/add-user-modal";
import { EditUserModal } from "@/components/admin/edit-user-modal";
import { deleteUserAction } from "@/server/actions/user.actions";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Trash2, Users } from "lucide-react";

export default async function AdminUsersPage() {
  const session = await auth();

  if (!session?.user || session.user.role !== "ADMIN") {
    redirect("/admin");
  }

  const users = await prisma.user.findMany({
    where: { role: { in: ["ADMIN", "HOD"] } },
    include: { department: true },
    orderBy: { createdAt: "desc" },
  });

  const departments = await prisma.department.findMany({
    orderBy: { name: "asc" },
  });

  return (
    <div className="p-8 space-y-8 min-h-screen bg-background">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="bg-primary/10 p-3 rounded-xl">
            <Users className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              Staff Management
            </h1>
            <p className="text-muted-foreground">
              Provision and audit institutional accounts.
            </p>
          </div>
        </div>
        <AddUserModal departments={departments} />
      </div>

      <div className="border rounded-xl bg-card shadow-sm overflow-hidden">
        <Table>
          <TableHeader className="bg-muted/50">
            <TableRow>
              <TableHead>Staff Email</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Department</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.map((u) => (
              <TableRow
                key={u.id}
                className="hover:bg-muted/30 transition-colors"
              >
                <TableCell className="font-medium">{u.email}</TableCell>
                <TableCell>
                  <Badge variant={u.role === "ADMIN" ? "default" : "outline"}>
                    {u.role}
                  </Badge>
                </TableCell>
                <TableCell>
                  {u.department ? (
                    u.department.name
                  ) : (
                    <span className="text-muted-foreground italic text-xs">
                      N/A (Admin)
                    </span>
                  )}
                </TableCell>
                <TableCell>
                  <Badge
                    className={
                      u.emailVerified
                        ? "bg-green-500 text-white"
                        : "bg-yellow-500 text-white"
                    }
                  >
                    {u.emailVerified ? "Active" : "Pending"}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    <EditUserModal user={u} departments={departments} />

                    {u.id !== session.user.id && (
                      <form
                        action={async () => {
                          "use server";
                          await deleteUserAction(u.id);
                        }}
                      >
                        <Button
                          variant="ghost"
                          size="icon"
                          className="text-destructive hover:text-destructive hover:bg-destructive/10"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </form>
                    )}
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
