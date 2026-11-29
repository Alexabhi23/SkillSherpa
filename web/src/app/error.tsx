"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Panel } from "@/components/ui/panel";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen bg-paper text-ink flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Panel title="APPLICATION ERROR">
          <div className="space-y-4">
            <p className="font-mono text-xs font-bold text-bad">
              ERROR: {error.message || "Unexpected rendering error."}
            </p>
            <Button variant="primary" size="sm" onClick={reset}>
              Retry view
            </Button>
          </div>
        </Panel>
      </div>
    </div>
  );
}
