import { z } from "zod";

export const JobOpeningSchema = z.object({
  id: z.string().optional(),

  title: z.string().min(5, "Title is too short"),
  position: z.string().min(2, "Position is required"),
  location: z.string().min(2, "Location is required"),
  specialization: z.string().min(2, "Specialization is required"),

  openPositions: z.coerce.number().min(1, "Must have at least 1 position"),

  deadline: z.string().min(1, "Deadline is required"),

  description: z.string().min(20, "Description is too short"),

  qualifications: z
    .array(z.string().min(3))
    .min(1, "At least one qualification required"),

  status: z.enum(["DRAFT", "PUBLISHED", "CLOSED"]),

  departmentId: z.string().min(1, "Department is required"),
});

export type JobOpeningInput = z.infer<typeof JobOpeningSchema>;
