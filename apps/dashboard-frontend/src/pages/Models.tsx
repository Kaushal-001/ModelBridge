import { useElysiaClient } from "@/Provider/Eden";
import { AppShell } from "@/components/AppShell";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useQuery } from "@tanstack/react-query";
import { Copy, Check, Box, Loader2 } from "lucide-react";
import { useState } from "react";

type ModelItem = {
  id?: string;
  name?: string;
  slug?: string;
  company?: { name?: string };
  [k: string]: unknown;
};

export function Models() {
  const elysiaClient = useElysiaClient();
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);

  const modelsQuery = useQuery({
    queryKey: ["models", "list"],
    queryFn: async () => {
      const res = await elysiaClient.models.get();
      if (!res.data) throw new Error("Failed to fetch models");
      return res.data;
    },
    retry: false,
  });

  const models: ModelItem[] = (modelsQuery.data as any)?.models ?? [];

  return (
    <AppShell>
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Models</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Browse the models available to your account
        </p>
      </div>

      <Card className="border-border/50 bg-card/50">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Box className="size-4 text-primary" />
            Available Models
          </CardTitle>
          <CardDescription>
            {modelsQuery.isLoading
              ? "Loading models..."
              : modelsQuery.isError
              ? "Failed to load models"
              : `${models.length} model${models.length === 1 ? "" : "s"} available`}
          </CardDescription>
        </CardHeader>

        <CardContent>
          {modelsQuery.isLoading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="size-5 animate-spin text-muted-foreground" />
            </div>
          ) : modelsQuery.isError ? (
            <div className="text-sm text-destructive bg-destructive/10 rounded-lg px-3 py-2">
              Couldn't fetch models. Make sure the backend is running and you're
              signed in.
            </div>
          ) : models.length === 0 ? (
            <div className="text-center py-12 text-sm text-muted-foreground">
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
                      Company
                    </th>
                    <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Slug
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {models.map((m, idx) => {
                    const key = String(m.id ?? m.slug ?? idx);
                    const slug = m.slug ?? "";
                    const isCopied =
                      copiedSlug != null && slug !== "" && copiedSlug === slug;
                    return (
                      <tr
                        key={key}
                        className="border-b border-border last:border-0 hover:bg-muted/20 transition-colors"
                      >
                        <td className="px-4 py-3.5 font-medium">
                          {m.name ?? "--"}
                        </td>
                        <td className="px-4 py-3.5 text-muted-foreground">
                          {m.company?.name ?? "--"}
                        </td>
                        <td className="px-4 py-3.5">
                          <div className="flex items-center gap-2">
                            <code className="text-xs font-mono bg-muted/50 px-2 py-0.5 rounded text-muted-foreground">
                              {m.slug ?? "--"}
                            </code>
                            {slug ? (
                              <Button
                                type="button"
                                variant="ghost"
                                size="icon-sm"
                                aria-label={isCopied ? "Copied" : "Copy slug"}
                                onClick={async () => {
                                  await navigator.clipboard.writeText(slug);
                                  setCopiedSlug(slug);
                                  window.setTimeout(
                                    () =>
                                      setCopiedSlug((cur) =>
                                        cur === slug ? null : cur
                                      ),
                                    1000
                                  );
                                }}
                              >
                                {isCopied ? (
                                  <Check className="size-3.5 text-emerald-400" />
                                ) : (
                                  <Copy className="size-3.5" />
                                )}
                              </Button>
                            ) : null}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </AppShell>
  );
}
