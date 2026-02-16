"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { UserPlus, Loader2, ShieldCheck, Mail } from "lucide-react";
import { provisionUserAction } from "@/server/actions/admin.actions";
import { toast } from "sonner";

interface Department {
  id: string;
  name: string;
}

export function AddUserModal({ departments }: { departments: Department[] }) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  // Controlled inputs for better validation/resetting
  const [role, setRole] = useState<"ADMIN" | "HOD">("HOD");
  const [email, setEmail] = useState("");
  const [departmentId, setDepartmentId] = useState<string>("");

  const resetForm = () => {
    setEmail("");
    setRole("HOD");
    setDepartmentId("");
  };

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    // 1. Client-side Domain Validation
    if (!email.endsWith("@iiti.ac.in")) {
      return toast.error("Invalid Domain", {
        description: "Staff accounts must use an @iiti.ac.in email address.",
      });
    }

    // 2. Department check for HODs
    if (role === "HOD" && !departmentId) {
      return toast.error("Selection Required", {
        description: "Please select a department for the HOD.",
      });
    }

    setLoading(true);

    const result = await provisionUserAction({
      email,
      role,
      departmentId: role === "HOD" ? departmentId : undefined,
    });

    setLoading(false);

    if (result.error) {
      toast.error("Provisioning Failed", { description: result.error });
    } else {
      const tempPass = result.tempPassword;

      toast.success("Internal User Created", {
        duration: 10000,
        description: (
          <div className="mt-2 flex flex-col gap-2">
            <p>A temporary account has been provisioned.</p>
            <div className="flex items-center justify-between rounded-md bg-muted px-3 py-2 border">
              <code className="text-xs font-mono font-bold text-primary">
                {tempPass}
              </code>
              <Button
                size="sm"
                variant="ghost"
                className="h-7 px-2 text-[10px] hover:bg-primary hover:text-primary-foreground"
                onClick={() => {
                  navigator.clipboard.writeText(tempPass as string);
                  toast.info("Password copied to clipboard");
                }}
              >
                Copy
              </Button>
            </div>
          </div>
        ),
      });

      resetForm();
      setOpen(false);
    }
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(val) => {
        setOpen(val);
        if (!val) resetForm(); // Reset when user closes modal
      }}
    >
      <DialogTrigger asChild>
        <Button className="gap-2 shadow-sm">
          <UserPlus className="h-4 w-4" />
          Add Internal User
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-primary" />
            Provision Staff Account
          </DialogTitle>
          <DialogDescription>
            Create an official account for faculty or administration.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6 pt-4">
          {/* Email Field */}
          <div className="space-y-2">
            <Label
              htmlFor="email"
              className="text-xs font-bold uppercase tracking-wider text-muted-foreground"
            >
              Institutional Email
            </Label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@iiti.ac.in"
                className="pl-10"
                required
              />
            </div>
          </div>

          {/* Role Selection */}
          <div className="space-y-2">
            <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              System Role
            </Label>
            <Select
              onValueChange={(v: "ADMIN" | "HOD") => setRole(v)}
              value={role}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select Role" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="HOD">Department HOD</SelectItem>
                <SelectItem value="ADMIN">System Admin</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Department Selection (Conditional) */}
          {role === "HOD" && (
            <div className="space-y-2 animate-in fade-in slide-in-from-top-2 duration-200">
              <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Assigned Department
              </Label>
              <Select onValueChange={setDepartmentId} value={departmentId}>
                <SelectTrigger>
                  <SelectValue placeholder="Select Department" />
                </SelectTrigger>
                <SelectContent>
                  {departments.map((d) => (
                    <SelectItem key={d.id} value={d.id}>
                      {d.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}

          <div className="pt-2">
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Creating...
                </>
              ) : (
                "Provision Account"
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
