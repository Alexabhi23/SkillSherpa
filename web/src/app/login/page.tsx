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
import { loginSchema, type LoginValues } from "@/lib/schemas";
import { useToastStore } from "@/lib/stores/toast-store";

export default function LoginPage() {
  const router = useRouter();
  const qc = useQueryClient();
  const pushToast = useToastStore((s) => s.push);
  const [formError, setFormError] = useState<string | null>(null);
  const [demoLoading, setDemoLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  async function onSubmit(values: LoginValues) {
    setFormError(null);
    try {
      const res = await api.auth.login(values);
      qc.setQueryData(["auth", "me"], res.user);
      pushToast("SAVED", "Signed in");
      router.push("/dashboard");
    } catch (err) {
      const msg = err instanceof ApiError ? err.message : "Sign in failed";
      setFormError(msg);
      pushToast("ERROR", msg);
    }
  }

  async function handleDemo() {
    setFormError(null);
    setDemoLoading(true);
    try {
      const res = await api.auth.login({
        email: "aarav@demo.com",
        password: "demodemo123",
      });
      qc.setQueryData(["auth", "me"], res.user);
      pushToast("SAVED", "Signed in as Aarav");
      router.push("/dashboard");
    } catch (err) {
      const msg = err instanceof ApiError ? err.message : "Demo sign in failed";
      setFormError(msg);
      pushToast("ERROR", msg);
    } finally {
      setDemoLoading(false);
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
          href="/signup"
          className="font-mono text-xs font-bold uppercase underline"
        >
          Create account
        </Link>
      </header>

      <main className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-md space-y-4">
          <Panel title="SIGN IN">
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
                autoComplete="current-password"
                placeholder="Minimum 6 characters"
                error={errors.password?.message}
                {...register("password")}
              />

              <Button
                type="submit"
                variant="primary"
                fullWidth
                disabled={isSubmitting || demoLoading}
              >
                {isSubmitting ? "Signing in..." : "Sign in"}
              </Button>
            </form>

            <div className="mt-4 pt-4 border-t-2 border-ink space-y-2">
              <p className="font-mono text-xs text-muted uppercase">
                DEMO ACCOUNT: aarav@demo.com / demodemo123
              </p>
              <Button
                type="button"
                variant="secondary"
                fullWidth
                onClick={handleDemo}
                disabled={isSubmitting || demoLoading}
              >
                {demoLoading ? "Signing in..." : "Try demo as Aarav"}
              </Button>
            </div>
          </Panel>

          <p className="font-mono text-xs text-muted text-center">
            No account yet?{" "}
            <Link href="/signup" className="text-ink font-bold underline">
              Create account
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
}
