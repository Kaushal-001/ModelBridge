import { useElysiaClient } from "@/Provider/Eden";
import { useQuery } from "@tanstack/react-query";
import { AppShell } from "@/components/AppShell";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router";
import { ArrowRight, Key, Box, Loader2, Coins } from "lucide-react";

export function Dashboard() {
  const elysiaClient = useElysiaClient();

  const profileQuery = useQuery({
    queryKey: ["auth", "profile"],
    queryFn: async () => {
      const res = await elysiaClient.auth.profile.get();
      return res;
    },
    retry: false,
  });

  const apiKeysQuery = useQuery({
    queryKey: ["api-keys"],
    queryFn: async () => {
      const res = await elysiaClient["api-keys"].get();
      if (!res.data) throw new Error("Failed to fetch api-keys");
      return res.data;
    },
  });

  const modelsQuery = useQuery({
    queryKey: ["models"],
    queryFn: async () => {
      const res = await elysiaClient.models.get();
      if (!res.data) throw new Error("Failed to fetch models");
      return res.data;
    },
  });

  const apiKeys = apiKeysQuery.data?.apiKeys ?? [];
  const activeKeys = apiKeys.filter((k) => !k.disabled);
  const models = modelsQuery.data?.models ?? [];
  const credits = profileQuery.data?.data?.credits;

  return (
    <AppShell>
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
        <p className="text-sm text-muted-foreground mt-1">
          At-a-glance overview of your account
        </p>
      </div>

      {/* Stat Cards */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="border-border/50 bg-card/50">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="size-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Key className="size-5 text-primary" />
              </div>
              <div>
                {apiKeysQuery.isLoading ? (
                  <Loader2 className="size-4 animate-spin text-muted-foreground" />
                ) : (
                  <>
                    <div className="text-2xl font-semibold">{activeKeys.length}</div>
                    <div className="text-xs text-muted-foreground">
                      Active keys ({apiKeys.length} total)
                    </div>
                  </>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50 bg-card/50">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="size-10 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                <Box className="size-5 text-emerald-400" />
              </div>
              <div>
                {modelsQuery.isLoading ? (
                  <Loader2 className="size-4 animate-spin text-muted-foreground" />
                ) : (
                  <>
                    <div className="text-2xl font-semibold">{models.length}</div>
                    <div className="text-xs text-muted-foreground">
                      Available models
                    </div>
                  </>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50 bg-card/50">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="size-10 rounded-lg bg-amber-500/10 flex items-center justify-center">
                <Coins className="size-5 text-amber-400" />
              </div>
              <div>
                {profileQuery.isLoading ? (
                  <Loader2 className="size-4 animate-spin text-muted-foreground" />
                ) : (
                  <>
                    <div className="text-2xl font-semibold">
                      {credits != null ? credits.toLocaleString() : "--"}
                    </div>
                    <div className="text-xs text-muted-foreground">Credits balance</div>
                  </>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* API Keys Table */}
      <Card className="border-border/50 bg-card/50">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <CardTitle className="text-base flex items-center gap-2">
                <Key className="size-4 text-primary" />
                API Keys
              </CardTitle>
              <CardDescription>
                {apiKeysQuery.isLoading
                  ? "Loading..."
                  : `${apiKeys.length} key${apiKeys.length !== 1 ? "s" : ""} configured`}
              </CardDescription>
            </div>
            <Button variant="ghost" size="sm" asChild>
              <Link to="/api-keys" className="flex items-center gap-1.5">
                View all
                <ArrowRight className="size-3" />
              </Link>
            </Button>
          </div>
        </CardHeader>

        <CardContent>
          {apiKeysQuery.isLoading ? (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="size-5 animate-spin text-muted-foreground" />
            </div>
          ) : apiKeys.length === 0 ? (
            <div className="text-center py-8 text-sm text-muted-foreground">
              No API keys yet.{" "}
              <Link to="/api-keys" className="text-primary hover:underline">
                Create one
              </Link>{" "}
              to get started.
            </div>
          ) : (
            <div className="rounded-lg border border-border overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-muted/30">
                    <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Name
                    </th>
                    <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Key
                    </th>
                    <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Status
                    </th>
                    <th className="text-right px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Credits Used
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {apiKeys.slice(0, 5).map((key) => (
                    <tr
                      key={key.id}
                      className="border-b border-border last:border-0 hover:bg-muted/20 transition-colors"
                    >
                      <td className="px-4 py-3.5 font-medium">{key.name}</td>
                      <td className="px-4 py-3.5">
                        <code className="text-xs font-mono bg-muted/50 px-2 py-0.5 rounded text-muted-foreground">
                          {key.apiKey.slice(0, 12)}...{key.apiKey.slice(-4)}
                        </code>
                      </td>
                      <td className="px-4 py-3.5">
                        <span
                          className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full ${
                            key.disabled
                              ? "bg-red-500/10 text-red-400"
                              : "bg-emerald-500/10 text-emerald-400"
                          }`}
                        >
                          <span
                            className={`size-1.5 rounded-full ${
                              key.disabled ? "bg-red-400" : "bg-emerald-400"
                            }`}
                          />
                          {key.disabled ? "Disabled" : "Active"}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 text-right tabular-nums text-muted-foreground">
                        {(key.credisConsumed ?? 0).toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Models Table */}
      <Card className="border-border/50 bg-card/50">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <CardTitle className="text-base flex items-center gap-2">
                <Box className="size-4 text-emerald-400" />
                Available Models
              </CardTitle>
              <CardDescription>
                {modelsQuery.isLoading
                  ? "Loading..."
                  : `${models.length} model${models.length !== 1 ? "s" : ""} available`}
              </CardDescription>
            </div>
            <Button variant="ghost" size="sm" asChild>
              <Link to="/models" className="flex items-center gap-1.5">
                View all
                <ArrowRight className="size-3" />
              </Link>
            </Button>
          </div>
        </CardHeader>

        <CardContent>
          {modelsQuery.isLoading ? (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="size-5 animate-spin text-muted-foreground" />
            </div>
          ) : models.length === 0 ? (
            <div className="text-center py-8 text-sm text-muted-foreground">
              No models available.
            </div>
          ) : (
            <div className="rounded-lg border border-border overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-muted/30">
                    <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Name
                    </th>
                    <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Slug
                    </th>
                    <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Company
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {models.slice(0, 7).map((model) => (
                    <tr
                      key={model.id}
                      className="border-b border-border last:border-0 hover:bg-muted/20 transition-colors"
                    >
                      <td className="px-4 py-3.5 font-medium">{model.name}</td>
                      <td className="px-4 py-3.5">
                        <code className="text-xs font-mono bg-muted/50 px-2 py-0.5 rounded text-muted-foreground">
                          {model.slug}
                        </code>
                      </td>
                      <td className="px-4 py-3.5 text-muted-foreground">
                        {model.company.name ?? "--"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </AppShell>
  );
}
