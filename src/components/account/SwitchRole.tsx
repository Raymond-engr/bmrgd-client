"use client";

import { ArrowLeftRight } from "lucide-react";
import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";
import { cn } from "@/lib/utils";

/**
 * Sidebar link for an account that is both author and reviewer. A token works
 * only for one role, so the other one signs in on its own page.
 */
export function SwitchRole({ to, collapsed = false }: { to: "author" | "reviewer"; collapsed?: boolean }) {
  const { user } = useAuth();
  if (!user?.roles?.includes(to)) return null;
  const label = `Switch to ${to}`;

  return (
    <Link
      href={`/${to}/login`}
      title={collapsed ? label : undefined}
      className={cn(
        "flex items-center space-x-3 px-3 py-2 text-sm font-medium text-tint transition-colors hover:bg-teal-deep hover:text-white",
        collapsed && "justify-center",
      )}
    >
      <ArrowLeftRight className="h-5 w-5 flex-shrink-0" />
      {!collapsed && <span>{label}</span>}
    </Link>
  );
}
