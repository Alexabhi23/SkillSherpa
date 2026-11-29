import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Panel } from "@/components/ui/panel";

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-paper text-ink flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Panel title="404 NOT FOUND">
          <div className="space-y-4">
            <p className="text-sm text-ink">
              The requested route does not exist in SkillSherpa.
            </p>
            <div className="flex gap-2">
              <Link href="/dashboard">
                <Button variant="primary" size="sm">
                  Go to dashboard
                </Button>
              </Link>
              <Link href="/">
                <Button variant="secondary" size="sm">
                  Go home
                </Button>
              </Link>
            </div>
          </div>
        </Panel>
      </div>
    </div>
  );
}
