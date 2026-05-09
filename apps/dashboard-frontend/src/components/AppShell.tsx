import { Link, useLocation, useNavigate } from "react-router";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useElysiaClient } from "@/Provider/Eden";
import {
  LayoutDashboard,
  Key,
  Coins,
  Box,
  BookOpen,
  Zap,
  LogOut,
  Loader2,
} from "lucide-react";

const navItems = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/api-keys", label: "API Keys", icon: Key },
  { to: "/credits", label: "Credits", icon: Coins },
  { to: "/models", label: "Models", icon: Box },
  { to: "/docs", label: "Docs", icon: BookOpen },
] as const;

export function AppShell({
  children,
  rightSlot,
}: {
  children: React.ReactNode;
  rightSlot?: React.ReactNode;
}) {
  const location = useLocation();
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const client = useElysiaClient();

  const signOutMutation = useMutation({
    mutationFn: () => client.auth["sign-out"].post(),
    onSuccess: () => {
      queryClient.clear();
      navigate("/");
    },
    onError: (error) => {
      console.error("Sign out failed:", error);
    },
  });

  return (
    <div className="min-h-dvh bg-background">
      <header className="sticky top-0 z-50 border-b border-border/60 bg-background/70 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-6 px-6">
          <Link
            to="/"
            className="flex items-center gap-2.5 font-semibold tracking-tight text-foreground hover:text-primary transition-colors"
          >
            <div className="size-8 rounded-lg bg-primary/15 flex items-center justify-center">
              <Zap className="size-4 text-primary" />
            </div>
            <span className="text-base">ModelBridge</span>
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => {
              const active = location.pathname === item.to;
              const Icon = item.icon;

              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={cn(
                    "flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all",
                    active
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:text-foreground hover:bg-accent/50"
                  )}
                >
                  <Icon className="size-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="ml-auto flex items-center gap-3">
            {rightSlot}

            <Button
              variant="ghost"
              size="sm"
              onClick={() => signOutMutation.mutate()}
              disabled={signOutMutation.isPending}
              className="text-muted-foreground hover:text-destructive"
            >
              {signOutMutation.isPending ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                <LogOut className="size-4" />
              )}
              <span className="hidden sm:inline">
                {signOutMutation.isPending ? "Signing out..." : "Sign Out"}
              </span>
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-10">
        <div className="space-y-8">{children}</div>
      </main>
    </div>
  );
}
