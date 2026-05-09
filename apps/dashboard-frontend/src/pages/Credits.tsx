import { useElysiaClient } from "@/Provider/Eden";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { AppShell } from "@/components/AppShell";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Coins, Loader2, Plus, CheckCircle2, AlertCircle } from "lucide-react";

export function Credits() {
  const elysiaClient = useElysiaClient();
  const queryClient = useQueryClient();

  const profileQuery = useQuery({
    queryKey: ["auth", "profile"],
    queryFn: async () => {
      const res = await elysiaClient.auth.profile.get();
      return res;
    },
    retry: false,
  });

  const onrampMutation = useMutation({
    mutationFn: async () => {
      const res = await elysiaClient.payments.onramp.post();
      return res;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["auth", "profile"] });
    },
  });

  const isAuthed =
    profileQuery.data?.data != null && profileQuery.data?.error == null;
  const credits = profileQuery.data?.data?.credits;

  return (
    <AppShell>
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Credits</h1>
        <p className="text-sm text-muted-foreground mt-1">
          View your balance and add credits
        </p>
      </div>

      {/* Balance Card */}
      <Card className="border-border/50 bg-card/50 overflow-hidden">
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-amber-500/5" />
          <CardHeader className="relative">
            <CardTitle className="text-base flex items-center gap-2">
              <Coins className="size-4 text-amber-400" />
              Balance
            </CardTitle>
            <CardDescription>
              {profileQuery.isLoading
                ? "Loading balance..."
                : isAuthed
                ? "Current credits for your account"
                : "Sign in to see your credits"}
            </CardDescription>
          </CardHeader>

          <CardContent className="relative space-y-6">
            {profileQuery.isLoading ? (
              <div className="flex items-center gap-2 text-muted-foreground">
                <Loader2 className="size-4 animate-spin" />
                <span className="text-sm">Fetching balance...</span>
              </div>
            ) : isAuthed ? (
              <div className="flex items-baseline gap-2">
                <span className="text-5xl font-bold tracking-tight">
                  {credits?.toLocaleString()}
                </span>
                <span className="text-lg text-muted-foreground font-medium">
                  credits
                </span>
              </div>
            ) : (
              <div className="flex items-center gap-2 text-muted-foreground">
                <AlertCircle className="size-4" />
                <span className="text-sm">
                  You are not signed in. Sign in to view your balance.
                </span>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-3">
              <Button
                onClick={() => onrampMutation.mutate()}
                disabled={!isAuthed || onrampMutation.isPending}
                className="glow-primary"
              >
                {onrampMutation.isPending ? (
                  <Loader2 className="size-4 animate-spin" />
                ) : (
                  <Plus className="size-4" />
                )}
                {onrampMutation.isPending
                  ? "Processing..."
                  : "Add Credits"}
              </Button>

              {onrampMutation.isError && (
                <span className="text-sm text-destructive flex items-center gap-1.5">
                  <AlertCircle className="size-3.5" />
                  Failed to add credits. Try again.
                </span>
              )}

              {onrampMutation.isSuccess && onrampMutation.data?.data && (
                <span className="text-sm text-emerald-400 flex items-center gap-1.5">
                  <CheckCircle2 className="size-3.5" />
                  {onrampMutation.data.data.message} - New balance:{" "}
                  <span className="font-semibold">
                    {onrampMutation.data.data.credits}
                  </span>
                </span>
              )}
            </div>
          </CardContent>
        </div>
      </Card>
    </AppShell>
  );
}
