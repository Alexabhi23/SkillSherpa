import { describe, expect, it } from "vitest";
import {
  interviewAnswerSchema,
  loginSchema,
  onboardingGoalSchema,
  onboardingProfileSchema,
  repoUrlSchema,
  signupSchema,
} from "@/lib/schemas";

describe("Zod schemas", () => {
  it("validates login credentials", () => {
    expect(
      loginSchema.safeParse({ email: "aarav@demo.com", password: "demodemo123" })
        .success
    ).toBe(true);
    expect(
      loginSchema.safeParse({ email: "not-an-email", password: "123" }).success
    ).toBe(false);
  });

  it("validates matching passwords on signup", () => {
    expect(
      signupSchema.safeParse({
        email: "new@demo.com",
        password: "password1",
        confirmPassword: "password1",
      }).success
    ).toBe(true);
    expect(
      signupSchema.safeParse({
        email: "new@demo.com",
        password: "password1",
        confirmPassword: "password2",
      }).success
    ).toBe(false);
  });

  it("validates onboarding profile and goal bounds", () => {
    expect(
      onboardingProfileSchema.safeParse({
        education: "B.Tech / B.E.",
        branch: "CSE",
        year: "3",
      }).success
    ).toBe(true);
    expect(
      onboardingProfileSchema.safeParse({
        education: "B.Tech / B.E.",
        branch: "CSE",
        year: "9",
      }).success
    ).toBe(false);

    expect(
      onboardingGoalSchema.safeParse({
        goal_role: "backend_engineer",
        hours_per_week: 12,
        target_weeks: 12,
      }).success
    ).toBe(true);
    expect(
      onboardingGoalSchema.safeParse({
        goal_role: "backend_engineer",
        hours_per_week: 80,
        target_weeks: 2,
      }).success
    ).toBe(false);
  });

  it("validates repo URL and interview answer length", () => {
    expect(
      repoUrlSchema.safeParse({ repo_url: "https://github.com/a/b" }).success
    ).toBe(true);
    expect(
      repoUrlSchema.safeParse({ repo_url: "ftp://bad" }).success
    ).toBe(false);

    expect(
      interviewAnswerSchema.safeParse({
        answer: "Use connection pooling and parameterized queries.",
      }).success
    ).toBe(true);
    expect(
      interviewAnswerSchema.safeParse({ answer: "Too short" }).success
    ).toBe(false);
  });
});
