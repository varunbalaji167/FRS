"use client";

import React, { useTransition, useState } from "react";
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
  Loader2,
  UserPlus,
  ArrowLeft,
} from "lucide-react";
import { toast } from "sonner";

import { AuthSchema, RegisterInput } from "../../server/schemas/user.schema";
import { signUpAction } from "../../server/actions/auth.actions";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { SocialAuth } from "@/components/auth/social-auth";

export default function SignupPage() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [showPassword, setShowPassword] = useState(false);

  const form = useForm<RegisterInput>({
    resolver: zodResolver(AuthSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = (values: RegisterInput) => {
    startTransition(async () => {
      // Manually trigger validation to catch the domain restriction
      const isValid = await form.trigger();
      if (!isValid) {
        const emailError = form.formState.errors.email?.message;
        if (emailError) toast.error(emailError);
        return;
      }

      try {
        const result = await signUpAction(values);
        if (result?.error) {
          toast.error(result.error);
        } else if (result?.success) {
          toast.success("Account created successfully! Redirecting to login");
          setTimeout(() => {
            router.push("/login");
          }, 1000);
        }
      } catch (error) {
        toast.error("An unexpected error occurred.");
      }
    });
  };

  return (
    <div className="flex min-h-screen">
      {/* Left Panel - Branding Area */}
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

        <div className="relative z-10 flex flex-col justify-between h-full p-12 text-primary-foreground">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-foreground/15 border border-primary-foreground/20 backdrop-blur-sm">
              <GraduationCap className="h-6 w-6" />
            </div>
            <div>
              <p className="font-bold text-sm tracking-tight uppercase">
                IIT Indore
              </p>
              <p className="text-xs opacity-60">Faculty Recruitment Portal</p>
            </div>
          </div>

          <div className="max-w-md">
            <h1 className="font-serif text-4xl font-bold leading-tight">
              Start your journey with IIT Indore
            </h1>
            <p className="mt-4 text-base opacity-70">
              Create an account to submit your application, upload credentials,
              and track your recruitment status in real-time.
            </p>
          </div>

          <div className="border-t border-primary-foreground/10 pt-6">
            <p className="text-sm opacity-60 italic leading-relaxed">
              &ldquo;The function of education is to teach one to think
              intensively and to think critically.&rdquo;
            </p>
            <p className="mt-2 text-xs opacity-40">- Martin Luther King Jr.</p>
          </div>
        </div>
      </div>

      {/* Right Panel - Form Area */}
      <div className="flex flex-1 flex-col items-center justify-center bg-background px-6 py-12 lg:w-[45%]">
        <div className="w-full max-w-md">
          {/* Mobile UI */}
          <div className="mb-8 flex items-center gap-3 lg:hidden text-foreground">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary">
              <GraduationCap className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <p className="font-bold text-sm">IIT Indore</p>
              <p className="text-xs text-muted-foreground">
                Faculty Recruitment
              </p>
            </div>
          </div>

          <div className="mb-8">
            <h2 className="font-serif text-2xl font-bold text-foreground">
              Create your account
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Register as an applicant to begin your process.
            </p>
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
                  <FormItem className="space-y-2">
                    <FormLabel className="text-sm font-medium">
                      Email Address
                    </FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                          {...field}
                          type="email"
                          placeholder="your.email@example.com"
                          className="pl-10 h-11"
                          disabled={isPending}
                        />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem className="space-y-2">
                    <FormLabel className="text-sm font-medium">
                      Password
                    </FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                          {...field}
                          type={showPassword ? "text" : "password"}
                          placeholder="Create a strong password"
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
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button
                type="submit"
                className="h-11 font-semibold mt-2"
                disabled={isPending}
              >
                {isPending ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Creating account...
                  </>
                ) : (
                  <>
                    <UserPlus className="mr-2 h-4 w-4" />
                    Register as Applicant
                  </>
                )}
              </Button>
            </form>
          </Form>
          <SocialAuth />
          <div className="mt-8 text-center border-t pt-6">
            <p className="text-sm text-muted-foreground">
              Already have an account?{" "}
              <Link
                href="/login"
                className="font-semibold text-primary hover:text-primary/80 transition-colors"
              >
                Sign in
              </Link>
            </p>
          </div>

          <div className="mt-6 text-center">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="h-3 w-3" /> Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
