"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth, withReviewerAuth } from "@/contexts/AuthContext";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Brand } from "@/components/Brand";
import { SwitchRole } from "@/components/account/SwitchRole";
import {
  LayoutDashboard,
  LogOut,
  ChevronLeft,
  ChevronRight,
  FileText,
  Menu,
  X,
  BookOpen,
  CheckSquare,
} from "lucide-react";

const navigationItems = [
  {
    name: "Dashboard",
    href: "/reviewer/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "My Assignments",
    href: "/reviewer/assignments",
    icon: FileText,
  },
  {
    name: "Completed Reviews",
    href: "/reviewer/completed",
    icon: CheckSquare,
  },
  {
    name: "Review Guideline",
    href: "/reviewer/review-guideline",
    icon: BookOpen,
  },
];

interface ReviewerLayoutProps {
  children: React.ReactNode;
}

function ReviewerLayoutComponent({ children }: ReviewerLayoutProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  // The menu belongs to the page it was opened on, so navigating closes it.
  const [menuPath, setMenuPath] = useState<string | null>(null);
  const pathname = usePathname();
  const isMobileMenuOpen = menuPath === pathname;
  const setIsMobileMenuOpen = useCallback((open: boolean) => setMenuPath(open ? pathname : null), [pathname]);
  const { user, logout } = useAuth();

  const dynamicRoutes = ["/reviewer/assignments"];

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      const sidebar = document.getElementById("mobile-sidebar");
      const menuButton = document.getElementById("mobile-menu-button");

      if (
        isMobileMenuOpen &&
        sidebar &&
        !sidebar.contains(event.target as Node) &&
        menuButton &&
        !menuButton.contains(event.target as Node)
      ) {
        setIsMobileMenuOpen(false);
      }
    };

    if (isMobileMenuOpen) {
      document.addEventListener("mousedown", handleOutsideClick);
    }

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, [isMobileMenuOpen, setIsMobileMenuOpen]);

  const logoutItem = {
    name: "Logout",
    action: handleLogout,
    icon: LogOut,
  };

  return (
    <div className="flex h-screen bg-tint/50">
      {/* Mobile overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-ink/50 z-40 lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Mobile Sidebar */}
      <div
        id="mobile-sidebar"
        className={cn(
          "on-teal fixed inset-y-0 left-0 z-50 w-64 bg-teal border-r border-teal-deep flex flex-col transition-transform duration-300 ease-in-out lg:hidden",
          isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="p-4 border-b border-teal-deep flex items-center justify-between">
          <Brand />
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsMobileMenuOpen(false)}
            className="p-1 h-8 w-8 text-white hover:bg-teal-deep"
          >
            <X className="h-5 w-5" />
          </Button>
        </div>

        {user && (
          <div className="p-4 border-b border-teal-deep">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-tint flex items-center justify-center">
                <span className="text-teal font-semibold text-sm">
                  {user.name?.charAt(0) || user.email?.charAt(0) || "R"}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-white truncate">
                  {user.name || user.email}
                </p>
                <p className="text-xs text-tint truncate">Reviewer</p>
              </div>
            </div>
          </div>
        )}

        <div className="flex-1 flex flex-col justify-between p-3">
          <nav className="space-y-1">
            {navigationItems.map((item) => {
              const isActive = dynamicRoutes.includes(item.href)
                ? pathname.startsWith(item.href)
                : pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "flex items-center space-x-3 px-3 py-2 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-teal-deep text-white"
                      : "text-tint hover:bg-teal-deep hover:text-white"
                  )}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <item.icon className="h-5 w-5 flex-shrink-0" />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>

          <nav className="space-y-1">
            <SwitchRole to="author" />

            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                logoutItem.action();
              }}
              className="flex items-center space-x-3 px-3 py-2 text-sm font-medium transition-colors w-full text-left text-tint hover:bg-teal-deep hover:text-white"
            >
              <logoutItem.icon className="h-5 w-5 flex-shrink-0" />
              <span>{logoutItem.name}</span>
            </button>
          </nav>
        </div>
      </div>

      {/* Desktop Sidebar */}
      <div
        className={cn(
          "on-teal hidden lg:flex bg-teal border-r border-teal-deep flex-col transition-all duration-300",
          isCollapsed ? "w-16" : "w-64"
        )}
      >
        <div className="p-4 border-b border-teal-deep flex items-center justify-between">
          {!isCollapsed && (
            <Brand />
          )}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="p-1 h-8 w-8 text-white hover:bg-teal-deep"
          >
            {isCollapsed ? (
              <ChevronRight className="h-4 w-4" />
            ) : (
              <ChevronLeft className="h-4 w-4" />
            )}
          </Button>
        </div>

        {!isCollapsed && user && (
          <div className="p-4 border-b border-teal-deep">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-tint flex items-center justify-center">
                <span className="text-teal font-semibold text-sm">
                  {user.name?.charAt(0) || user.email?.charAt(0) || "R"}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-white truncate">
                  {user.name || user.email}
                </p>
                <p className="text-xs text-tint truncate">Reviewer</p>
              </div>
            </div>
          </div>
        )}

        <div className="flex-1 flex flex-col justify-between p-3">
          <nav className="space-y-1">
            {navigationItems.map((item) => {
              const isActive = dynamicRoutes.includes(item.href)
                ? pathname.startsWith(item.href)
                : pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "flex items-center space-x-3 px-3 py-2 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-teal-deep text-white"
                      : "text-tint hover:bg-teal-deep hover:text-white",
                    isCollapsed && "justify-center"
                  )}
                  title={isCollapsed ? item.name : undefined}
                >
                  <item.icon className="h-5 w-5 flex-shrink-0" />
                  {!isCollapsed && <span>{item.name}</span>}
                </Link>
              );
            })}
          </nav>

          <nav className="space-y-1">
            <SwitchRole to="author" collapsed={isCollapsed} />

            <button
              onClick={logoutItem.action}
              className={cn(
                "flex items-center space-x-3 px-3 py-2 text-sm font-medium transition-colors w-full text-left",
                "text-tint hover:bg-teal-deep hover:text-white",
                isCollapsed && "justify-center"
              )}
              title={isCollapsed ? logoutItem.name : undefined}
            >
              <logoutItem.icon className="h-5 w-5 flex-shrink-0" />
              {!isCollapsed && <span>{logoutItem.name}</span>}
            </button>
          </nav>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Mobile Header */}
        <div className="lg:hidden bg-white border-b border-rule px-4 py-3 flex items-center justify-between">
          <button
            id="mobile-menu-button"
            type="button"
            className="text-soft hover:text-soft focus:outline-none focus:ring-2 focus:ring-teal p-2 -ml-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle mobile menu"
          >
            <Menu className="h-6 w-6" />
          </button>
          <Brand onWhite />
          <div className="w-10 h-8 flex items-center justify-end">
            {user && (
              <div className="w-8 h-8 bg-tint flex items-center justify-center">
                <span className="text-teal font-semibold text-xs">
                  {user.name?.charAt(0) || user.email?.charAt(0) || "R"}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 overflow-auto bg-tint/50">{children}</div>
      </div>
    </div>
  );
}

export const ReviewerLayout = withReviewerAuth(ReviewerLayoutComponent);