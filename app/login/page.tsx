"use client";

import React, { useState, useTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  GraduationCap,
  Lock,
  Mail,
  Eye,
  EyeOff,
  AlertCircle,
  Loader2,
  User,
  Shield,
} from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { cn } from "@/lib/utils";

import { loginAction } from "../../server/actions/auth.actions";
import {
  ApplicantLoginSchema,
  InternalLoginSchema,
  type ApplicantLoginInput,
  type InternalLoginInput,
} from "../../server/schemas/user.schema";
import { SocialAuth } from "@/components/auth/social-auth";

export default function LoginPage() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState<"applicant" | "admin">("applicant");

  // Layer 1 & 3: Form setup with dynamic Zod Schema based on selected role
  const form = useForm<ApplicantLoginInput | InternalLoginInput>({
    resolver: zodResolver(
      role === "admin" ? InternalLoginSchema : ApplicantLoginSchema,
    ),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  // Layer 2: Secure Transport via Server Action
  // Inside app/login/page.tsx

  async function onSubmit(values: ApplicantLoginInput | InternalLoginInput) {
    startTransition(async () => {
      const result = await loginAction(values, role);

      if (result?.error) {
        toast.error(result.error);
      } else {
        // 1. Success Toast
        toast.success("Login Successful!", {
          description: "Entering IIT Indore Portal...",
        });

        // 2. The "Hard Sync" Navigation
        // We use window.location.href instead of router.push.
        // This forces the entire app (including the Header) to reload
        // and read the fresh session cookie from the browser.
        setTimeout(() => {
          const destination = role === "admin" ? "/admin" : "/dashboard";
          window.location.href = destination;
        }, 500); // Small delay to let the user see the toast
      }
    });
  }

  return (
    <div className="flex min-h-screen">
      {/* Left Panel - Campus Image & Branding */}
      <div className="relative hidden lg:flex lg:w-[55%] flex-col justify-between bg-primary overflow-hidden">
        <Image
          src="/images/iit-indore-campus.jpg"
          alt="IIT Indore Campus"
          fill
          className="object-cover opacity-30"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/95 via-primary/80 to-primary/60" />

        <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full border border-primary-foreground/10" />
        <div className="absolute -bottom-32 -left-32 w-[500px] h-[500px] rounded-full border border-primary-foreground/5" />

        <div className="relative z-10 flex flex-col justify-between h-full p-12">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-foreground/15 border border-primary-foreground/20 backdrop-blur-sm">
              <GraduationCap className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <p className="font-bold text-primary-foreground text-sm tracking-tight">
                Indian Institute of Technology Indore
              </p>
              <p className="text-xs text-primary-foreground/60">
                Faculty Recruitment Portal
              </p>
            </div>
          </div>

          <div className="max-w-md">
            <h1 className="font-serif text-4xl font-bold text-primary-foreground leading-tight text-balance">
              Welcome to the Faculty Recruitment Portal
            </h1>
            <p className="mt-4 text-base leading-relaxed text-primary-foreground/70">
              Join one of India&apos;s premier Institutes of Eminence. Access
              your application, track your progress, or manage the recruitment
              pipeline.
            </p>
            <div className="mt-8 flex gap-6">
              {[
                { label: "Open Positions", value: "8" },
                { label: "Departments", value: "11" },
                { label: "Applications", value: "347+" },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="text-2xl font-bold text-primary-foreground">
                    {stat.value}
                  </p>
                  <p className="text-xs text-primary-foreground/50">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-primary-foreground/10 pt-6">
            <blockquote className="text-sm text-primary-foreground/60 italic leading-relaxed">
              &ldquo;Research is formalized curiosity. It is poking and prying
              with a purpose.&rdquo;
            </blockquote>
            <p className="mt-2 text-xs text-primary-foreground/40">
              - Zora Neale Hurston
            </p>
          </div>
        </div>
      </div>

      {/* Right Panel - Login Form  */}
      <div className="flex flex-1 flex-col items-center justify-center bg-background px-6 py-12 lg:w-[45%]">
        <div className="w-full max-w-md">
          <div className="mb-8 flex items-center gap-3 lg:hidden">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary">
              <GraduationCap className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <p className="font-bold text-foreground text-sm">IIT Indore</p>
              <p className="text-xs text-muted-foreground">
                Faculty Recruitment
              </p>
            </div>
          </div>

          <div className="mb-8">
            <h2 className="font-serif text-2xl font-bold text-foreground">
              Sign in to your account
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Select your portal and enter your credentials to continue.
            </p>
          </div>

          {/* Role Toggle */}
          <div className="mb-6">
            <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3 block">
              Select Portal
            </Label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  setRole("applicant");
                  form.reset();
                }}
                className={cn(
                  "flex items-center gap-3 rounded-xl border-2 p-4 text-left transition-all",
                  role === "applicant"
                    ? "border-primary bg-primary/5"
                    : "border-border bg-card hover:border-muted-foreground/30",
                )}
              >
                <div
                  className={cn(
                    "flex h-10 w-10 items-center justify-center rounded-lg",
                    role === "applicant"
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground",
                  )}
                >
                  <User className="h-5 w-5" />
                </div>
                <div>
                  <p
                    className={cn(
                      "text-sm font-semibold",
                      role === "applicant" ? "text-primary" : "text-foreground",
                    )}
                  >
                    Applicant
                  </p>
                  <p className="text-xs text-muted-foreground">Apply & track</p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => {
                  setRole("admin");
                  form.reset();
                }}
                className={cn(
                  "flex items-center gap-3 rounded-xl border-2 p-4 text-left transition-all",
                  role === "admin"
                    ? "border-primary bg-primary/5"
                    : "border-border bg-card hover:border-muted-foreground/30",
                )}
              >
                <div
                  className={cn(
                    "flex h-10 w-10 items-center justify-center rounded-lg",
                    role === "admin"
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground",
                  )}
                >
                  <Shield className="h-5 w-5" />
                </div>
                <div>
                  <p
                    className={cn(
                      "text-sm font-semibold",
                      role === "admin" ? "text-primary" : "text-foreground",
                    )}
                  >
                    Institute Portal
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Admin / Faculty
                  </p>
                </div>
              </button>
            </div>
          </div>

          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="flex flex-col gap-5"
            >
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem className="flex flex-col gap-2">
                    <Label className="text-sm font-medium text-foreground">
                      Email Address
                    </Label>
                    <FormControl>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                          {...field}
                          type="email"
                          placeholder={
                            role === "admin"
                              ? "admin@iiti.ac.in"
                              : "your.email@example.com"
                          }
                          className="pl-10 h-11"
                          disabled={isPending}
                        />
                      </div>
                    </FormControl>
                    <FormMessage className="text-xs" />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem className="flex flex-col gap-2">
                    <div className="flex items-center justify-between">
                      <Label className="text-sm font-medium text-foreground">
                        Password
                      </Label>
                      <button
                        type="button"
                        className="text-xs font-medium text-primary hover:text-primary/80 transition-colors"
                      >
                        Forgot Password?
                      </button>
                    </div>
                    <FormControl>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                          {...field}
                          type={showPassword ? "text" : "password"}
                          placeholder="Enter your password"
                          className="pl-10 pr-10 h-11"
                          disabled={isPending}
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                        >
                          {showPassword ? (
                            <EyeOff className="h-4 w-4" />
                          ) : (
                            <Eye className="h-4 w-4" />
                          )}
                        </button>
                      </div>
                    </FormControl>
                    <FormMessage className="text-xs" />
                  </FormItem>
                )}
              />

              <Button
                type="submit"
                className="h-11 font-semibold mt-1"
                disabled={isPending}
              >
                {isPending ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin mr-2" />
                    Signing in...
                  </>
                ) : (
                  <>
                    <Lock className="h-4 w-4 mr-2" />
                    Sign In
                  </>
                )}
              </Button>
            </form>
          </Form>
          <SocialAuth />
          <div className="mt-6 text-center">
            <p className="text-sm text-muted-foreground">
              New applicant?{" "}
              <Link
                href="/signup"
                className="font-semibold text-primary hover:text-primary/80 transition-colors"
              >
                Create an account
              </Link>
            </p>
          </div>

          <Card className="mt-8 border-dashed border-border">
            <CardContent className="p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                Demo Credentials
              </p>
              <div className="grid grid-cols-2 gap-4 text-xs">
                <div>
                  <p className="font-semibold text-foreground mb-1">
                    Applicant
                  </p>
                  <p className="text-muted-foreground">
                    priya.sharma@email.com
                  </p>
                  <p className="text-muted-foreground">applicant123</p>
                </div>
                <div>
                  <p className="font-semibold text-foreground mb-1">Admin</p>
                  <p className="text-muted-foreground">admin@iiti.ac.in</p>
                  <p className="text-muted-foreground">admin123</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="mt-6 text-center">
            <Link
              href="/"
              className="text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
