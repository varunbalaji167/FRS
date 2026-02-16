import { z } from "zod";

const baseAuthFields = {
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
};

// 1. Applicant Login Schema (Block institutional domain)
export const ApplicantLoginSchema = z
  .object({
    ...baseAuthFields,
  })
  .refine((data) => !data.email.endsWith("@iiti.ac.in"), {
    message:
      "Institutional account detected. Please use the Institute Portal tab.",
    path: ["email"],
  });

// 2. Internal Login Schema (Strict @iiti.ac.in only)
export const InternalLoginSchema = z
  .object({
    ...baseAuthFields,
  })
  .refine((data) => data.email.endsWith("@iiti.ac.in"), {
    message: "Institute Portal requires an @iiti.ac.in email address.",
    path: ["email"],
  });

export const AuthSchema = z
  .object({
    ...baseAuthFields,
  })
  .refine((data) => !data.email.endsWith("@iiti.ac.in"), {
    message:
      "Institutional accounts cannot be created via the public signup page. Please contact the administrator.",
    path: ["email"],
  });
export type ApplicantLoginInput = z.infer<typeof ApplicantLoginSchema>;
export type InternalLoginInput = z.infer<typeof InternalLoginSchema>;
export type RegisterInput = z.infer<typeof AuthSchema>;
