"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { api, ApiError } from "@/lib/api";
import { useToastStore } from "@/lib/stores/toast-store";

export function LandingActions() {
  const router = useRouter();
  const qc = useQueryClient();
  const pushToast = useToastStore((s) => s.push);
  const [loadingDemo, setLoadingDemo] = useState(false);

  async function handleDemoLogin() {
    setLoadingDemo(true);
    try {
      const res = await api.auth.login({
        email: "aarav@demo.com",
        password: "demodemo123",
      });
      qc.setQueryData(["auth", "me"], res.user);
      pushToast("SAVED", "Signed in as Aarav");
      router.push("/dashboard");
    } catch (err) {
      const msg =
        err instanceof ApiError ? err.message : "Could not sign in to demo account";
      pushToast("ERROR", msg);
    } finally {
      setLoadingDemo(false);
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <Link href="/signup">
        <Button variant="primary" size="lg">
          Start free
        </Button>
      </Link>
      <Button
        variant="secondary"
        size="lg"
        onClick={handleDemoLogin}
        disabled={loadingDemo}
      >
        {loadingDemo ? "Signing in..." : "Try demo as Aarav"}
      </Button>
    </div>
  );
}
