"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Edit2, Loader2, ShieldAlert } from "lucide-react";
import { updateUserAction } from "@/server/actions/user.actions";
import { toast } from "sonner";

export function EditUserModal({
  user,
  departments,
}: {
  user: any;
  departments: any[];
}) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [role, setRole] = useState(user.role);
  const [deptId, setDeptId] = useState(user.departmentId || "none");

  async function handleUpdate() {
    setLoading(true);
    const result = await updateUserAction(user.id, {
      role,
      departmentId: deptId === "none" ? null : deptId,
    });
    setLoading(false);

    if (result.error) {
      toast.error(result.error);
    } else {
      toast.success("Staff profile updated successfully");
      setOpen(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 text-muted-foreground hover:text-primary"
        >
          <Edit2 className="h-4 w-4" />
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <ShieldAlert className="h-5 w-5 text-primary" />
            Edit Staff Permissions
          </DialogTitle>
          <DialogDescription>
            Modify the institutional role and department for this user.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          <div className="space-y-2">
            <Label className="text-xs uppercase font-bold text-muted-foreground">
              Account Email
            </Label>
            <div className="p-3 bg-muted/50 rounded-md text-sm font-mono border italic">
              {user.email}
            </div>
          </div>

          <div className="space-y-2">
            <Label>System Role</Label>
            <Select onValueChange={setRole} defaultValue={role}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="HOD">Department HOD</SelectItem>
                <SelectItem value="ADMIN">System Admin</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {role === "HOD" && (
            <div className="space-y-2 animate-in fade-in slide-in-from-top-1">
              <Label>Assigned Department</Label>
              <Select onValueChange={setDeptId} defaultValue={deptId}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">No Department Assigned</SelectItem>
                  {departments.map((d) => (
                    <SelectItem key={d.id} value={d.id}>
                      {d.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}

          <Button onClick={handleUpdate} className="w-full" disabled={loading}>
            {loading ? (
              <Loader2 className="animate-spin mr-2 h-4 w-4" />
            ) : (
              "Save Changes"
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
