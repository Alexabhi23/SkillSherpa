"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Panel } from "@/components/ui/panel";
import { api, ApiError } from "@/lib/api";
import { signupSchema, type SignupValues } from "@/lib/schemas";
import { useToastStore } from "@/lib/stores/toast-store";

export default function SignupPage() {
  const router = useRouter();
  const qc = useQueryClient();
  const pushToast = useToastStore((s) => s.push);
  const [formError, setFormError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignupValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: { email: "", password: "", confirmPassword: "" },
  });

  async function onSubmit(values: SignupValues) {
    setFormError(null);
    try {
      const res = await api.auth.signup({
        email: values.email,
        password: values.password,
      });
      qc.setQueryData(["auth", "me"], res.user);
      pushToast("SAVED", "Account created");
      router.push("/onboarding");
    } catch (err) {
      const msg = err instanceof ApiError ? err.message : "Sign up failed";
      setFormError(msg);
      pushToast("ERROR", msg);
    }
  }

  return (
    <div className="min-h-screen bg-paper text-ink flex flex-col">
      <header className="border-b-2 border-ink px-4 sm:px-6 py-4 flex items-center justify-between">
        <Link
          href="/"
          className="font-mono text-sm font-bold uppercase tracking-wider"
        >
          SKILLSHERPA
        </Link>
        <Link
          href="/login"
          className="font-mono text-xs font-bold uppercase underline"
        >
          Sign in
        </Link>
      </header>

      <main className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-md space-y-4">
          <Panel title="CREATE ACCOUNT">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              {formError ? (
                <div className="border-2 border-bad bg-surface p-3 font-mono text-xs font-bold text-bad">
                  ERROR: {formError}
                </div>
              ) : null}

              <Input
                label="EMAIL"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                error={errors.email?.message}
                {...register("email")}
              />

              <Input
                label="PASSWORD"
                type="password"
                autoComplete="new-password"
                placeholder="Minimum 6 characters"
                error={errors.password?.message}
                {...register("password")}
              />

              <Input
                label="CONFIRM PASSWORD"
                type="password"
                autoComplete="new-password"
                placeholder="Repeat password"
                error={errors.confirmPassword?.message}
                {...register("confirmPassword")}
              />

              <Button
                type="submit"
                variant="primary"
                fullWidth
                disabled={isSubmitting}
              >
                {isSubmitting ? "Creating account..." : "Create account"}
              </Button>
            </form>
          </Panel>

          <p className="font-mono text-xs text-muted text-center">
            Already registered?{" "}
            <Link href="/login" className="text-ink font-bold underline">
              Sign in
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
}
