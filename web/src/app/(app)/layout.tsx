import type { ReactNode } from "react";
import { NavShell } from "@/components/ui/nav-shell";

export default function AppSectionLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <NavShell>{children}</NavShell>;
}
