import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("Enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export type LoginValues = z.infer<typeof loginSchema>;

export const signupSchema = z
  .object({
    email: z.string().email("Enter a valid email address"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: z.string().min(6, "Confirm your password"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export type SignupValues = z.infer<typeof signupSchema>;

export const onboardingProfileSchema = z.object({
  education: z.string().min(2, "Select or enter your education"),
  branch: z.string().min(2, "Enter your branch or major"),
  year: z.coerce
    .number()
    .int()
    .min(1, "Year must be between 1 and 6")
    .max(6, "Year must be between 1 and 6"),
});

export const onboardingGoalSchema = z.object({
  goal_role: z.string().min(2, "Select a target role"),
  hours_per_week: z.coerce
    .number()
    .int()
    .min(1, "Minimum 1 hour per week")
    .max(60, "Maximum 60 hours per week"),
  target_weeks: z.coerce
    .number()
    .int()
    .min(4, "Minimum 4 weeks")
    .max(24, "Maximum 24 weeks"),
});

export const repoUrlSchema = z.object({
  repo_url: z
    .string()
    .trim()
    .refine(
      (v) => v === "" || /^https?:\/\/.+/.test(v),
      "Enter a valid http or https URL"
    ),
});

export const interviewAnswerSchema = z.object({
  answer: z
    .string()
    .trim()
    .min(20, "Write at least 20 characters to evaluate your answer"),
});
