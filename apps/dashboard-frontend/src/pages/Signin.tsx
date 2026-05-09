import { useElysiaClient } from "@/Provider/Eden";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useMutation } from "@tanstack/react-query";
import { Zap, Loader2, ArrowRight } from "lucide-react";
import { useRef, useState } from "react";
import { Link, useNavigate } from "react-router";

export function Signin() {
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const elysiaClient = useElysiaClient();
  const navigate = useNavigate();

  const mutation = useMutation({
    mutationFn: async ({
      email,
      password,
    }: {
      email: string;
      password: string;
    }) => {
      let response = await elysiaClient.auth["sign-in"].post({
        email,
        password,
      });
      return response.data;
    },
    onSuccess: () => {
      setTimeout(() => navigate("/dashboard"), 1000);
    },
  });

  const canSubmit =
    email.trim().length > 0 && password.length > 0 && !mutation.isPending;

  return (
    <div className="min-h-dvh bg-background flex flex-col">
      <div className="flex-1 flex items-center justify-center relative">
        <div className="absolute inset-0 bg-grid opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/3 via-transparent to-transparent" />

        <div className="relative w-full max-w-md px-6 space-y-8">
          {/* Logo */}
          <div className="text-center space-y-4">
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 text-foreground hover:text-primary transition-colors"
            >
              <div className="size-10 rounded-xl bg-primary/15 flex items-center justify-center">
                <Zap className="size-5 text-primary" />
              </div>
              <span className="text-xl font-semibold tracking-tight">
                ModelBridge
              </span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Sign in to your account
            </p>
          </div>

          <Card className="border-border/50 bg-card/80 backdrop-blur-sm">
            <CardContent className="space-y-4 pt-6">
              <div className="space-y-2">
                <Label htmlFor="signin-email" className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Email
                </Label>
                <Input
                  id="signin-email"
                  placeholder="you@example.com"
                  type="email"
                  autoComplete="email"
                  ref={emailRef}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") passwordRef.current?.focus();
                  }}
                  className="bg-background/50"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="signin-password" className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Password
                </Label>
                <Input
                  id="signin-password"
                  placeholder="Enter your password"
                  type="password"
                  autoComplete="current-password"
                  ref={passwordRef}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && canSubmit) {
                      mutation.mutate({ email, password });
                    }
                  }}
                  className="bg-background/50"
                />
              </div>

              {mutation.isError && (
                <div className="text-sm text-destructive bg-destructive/10 rounded-lg px-3 py-2">
                  Sign in failed. Please check your credentials and try again.
                </div>
              )}
            </CardContent>

            <CardFooter className="flex flex-col gap-4">
              <Button
                className="w-full glow-primary"
                disabled={!canSubmit}
                onClick={() => mutation.mutate({ email, password })}
              >
                {mutation.isPending ? (
                  <Loader2 className="size-4 animate-spin" />
                ) : mutation.isSuccess ? (
                  "Signed in. Redirecting..."
                ) : (
                  <>
                    Sign In
                    <ArrowRight className="size-4" />
                  </>
                )}
              </Button>

              <p className="text-sm text-muted-foreground text-center">
                Don't have an account?{" "}
                <Link
                  to="/signup"
                  className="text-primary hover:underline font-medium"
                >
                  Sign up
                </Link>
              </p>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
}
