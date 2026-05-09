import { useElysiaClient } from "@/Provider/Eden";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router";

import { AppShell } from "@/components/AppShell";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import {
  Zap,
  Key,
  Coins,
  LayoutDashboard,
  ArrowRight,
  Box,
  BookOpen,
  Loader2,
} from "lucide-react";

const quickLinks = [
  {
    to: "/dashboard",
    label: "Dashboard",
    desc: "Overview of your account",
    icon: LayoutDashboard,
  },
  {
    to: "/api-keys",
    label: "API Keys",
    desc: "Create and manage keys",
    icon: Key,
  },
  {
    to: "/credits",
    label: "Credits",
    desc: "Check balance and top up",
    icon: Coins,
  },
  {
    to: "/models",
    label: "Models",
    desc: "Browse available models",
    icon: Box,
  },
  {
    to: "/docs",
    label: "Documentation",
    desc: "Integration guides",
    icon: BookOpen,
  },
];

export function Landing() {
  const elysiaClient = useElysiaClient();

  const profileQuery = useQuery({
    queryKey: ["auth", "profile"],
    queryFn: async () => {
      const res = await elysiaClient.auth.profile.get();
      return res;
    },
    retry: false,
  });

  const isAuthed =
    profileQuery.data?.data != null && profileQuery.data?.error == null;

  return (
    <AppShell
      rightSlot={
        !isAuthed && !profileQuery.isLoading ? (
          <div className="hidden items-center gap-2 md:flex">
            <Button asChild variant="ghost" size="sm">
              <Link to="/signin">Sign in</Link>
            </Button>
            <Button asChild size="sm" className="glow-primary">
              <Link to="/signup">Sign up</Link>
            </Button>
          </div>
        ) : null
      }
    >
      {/* Hero */}
      <div className="relative overflow-hidden rounded-2xl border border-border/50 bg-card/50 px-8 py-16 text-center">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />

        <div className="relative space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-xs font-medium text-primary">
            <Zap className="size-3.5" />
            Unified AI Gateway
          </div>

          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            <span className="text-gradient">One API</span> for every model
          </h1>

          <p className="mx-auto max-w-lg text-muted-foreground text-lg">
            Access GPT, Claude, Gemini, and more through a single, simple API.
            Manage keys, track usage, and switch models effortlessly.
          </p>

          {profileQuery.isLoading ? (
            <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
              <Loader2 className="size-4 animate-spin" />
              Checking session...
            </div>
          ) : isAuthed ? (
            <div className="flex items-center justify-center gap-4">
              <Button asChild size="lg" className="glow-primary">
                <Link to="/dashboard">
                  Go to Dashboard
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
              <div className="text-sm text-muted-foreground">
                Balance:{" "}
                <span className="font-semibold text-foreground">
                  {profileQuery.data!.data!.credits} credits
                </span>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-center gap-3">
              <Button asChild size="lg" className="glow-primary">
                <Link to="/signup">
                  Get Started
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link to="/signin">Sign in</Link>
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Quick Links */}
      <div>
        <h2 className="text-lg font-semibold mb-4">Quick Access</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {quickLinks.map((link) => {
            const Icon = link.icon;
            return (
              <Link key={link.to} to={link.to}>
                <Card className="group h-full border-border/50 bg-card/50 hover:border-primary/30 hover:bg-card/80 transition-all cursor-pointer">
                  <CardContent className="flex items-start gap-4 pt-6">
                    <div className="size-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/15 transition-colors">
                      <Icon className="size-5 text-primary" />
                    </div>
                    <div className="space-y-1 min-w-0">
                      <div className="text-sm font-medium group-hover:text-primary transition-colors flex items-center gap-1.5">
                        {link.label}
                        <ArrowRight className="size-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {link.desc}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>
    </AppShell>
  );
}
