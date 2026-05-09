import { useElysiaClient } from "@/Provider/Eden";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";

import { AppShell } from "@/components/AppShell";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Key, Plus, Loader2, Trash2, Copy, Check } from "lucide-react";

type ApiKeyItem = {
  id: number;
  name: string;
  apiKey: string;
  disabled: boolean;
};

export function ApiKeys() {
  const elysiaClient = useElysiaClient();
  const apiKeysClient = (elysiaClient as any)["api-keys"];
  const queryClient = useQueryClient();
  const [newName, setNewName] = useState("");
  const [copiedId, setCopiedId] = useState<number | null>(null);

  const listQuery = useQuery({
    queryKey: ["api-keys", "list"],
    queryFn: async () => apiKeysClient.get(),
    retry: false,
  });

  const createMutation = useMutation({
    mutationFn: async (name: string) => apiKeysClient.post({ name }),
    onSuccess: () => {
      setNewName("");
      void queryClient.invalidateQueries({ queryKey: ["api-keys", "list"] });
    },
  });

  const toggleMutation = useMutation({
    mutationFn: async (item: ApiKeyItem) =>
      apiKeysClient.put({
        id: item.id.toString(),
        disabled: !item.disabled,
      }),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["api-keys", "list"] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: number) =>
      apiKeysClient({ id: id.toString() }).delete(),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["api-keys", "list"] });
    },
  });

  const apiKeys: ApiKeyItem[] =
    listQuery.data?.data?.apiKeys?.map((k: any) => ({
      id: k.id,
      name: k.name,
      apiKey: k.apiKey,
      disabled: k.disabled,
    })) ?? [];

  const copyKey = async (key: ApiKeyItem) => {
    await navigator.clipboard.writeText(key.apiKey);
    setCopiedId(key.id);
    setTimeout(() => setCopiedId((cur) => (cur === key.id ? null : cur)), 1500);
  };

  return (
    <AppShell>
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">API Keys</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Create and manage API keys for accessing models
        </p>
      </div>

      {/* Create Key */}
      <Card className="border-border/50 bg-card/50">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Plus className="size-4 text-primary" />
            Create New Key
          </CardTitle>
          <CardDescription>
            Give your key a descriptive name to identify it later.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <Label htmlFor="api-key-name" className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Key Name
            </Label>
            <div className="flex gap-3">
              <Input
                id="api-key-name"
                placeholder="e.g. production-dashboard"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && newName)
                    createMutation.mutate(newName);
                }}
                className="bg-background/50"
              />
              <Button
                onClick={() => createMutation.mutate(newName)}
                disabled={!newName || createMutation.isPending}
                className="glow-primary shrink-0"
              >
                {createMutation.isPending ? (
                  <Loader2 className="size-4 animate-spin" />
                ) : (
                  <>
                    <Plus className="size-4" />
                    Create
                  </>
                )}
              </Button>
            </div>
          </div>
        </CardContent>
        {(createMutation.isError || createMutation.isSuccess) && (
          <CardFooter>
            {createMutation.isError && (
              <span className="text-sm text-destructive">
                Failed to create key. Try again.
              </span>
            )}
            {createMutation.isSuccess && createMutation.data?.data && (
              <span className="text-sm text-emerald-400">
                Created key ending with{" "}
                <code className="font-mono bg-muted/50 px-1.5 py-0.5 rounded">
                  {createMutation.data.data.apiKey.slice(-6)}
                </code>
              </span>
            )}
          </CardFooter>
        )}
      </Card>

      {/* Existing Keys */}
      <Card className="border-border/50 bg-card/50">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Key className="size-4 text-primary" />
            Existing Keys
          </CardTitle>
          <CardDescription>
            {listQuery.isLoading
              ? "Loading..."
              : apiKeys.length === 0
              ? "No keys found"
              : `${apiKeys.length} key${apiKeys.length !== 1 ? "s" : ""} configured`}
          </CardDescription>
        </CardHeader>

        <CardContent>
          {listQuery.isLoading ? (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="size-5 animate-spin text-muted-foreground" />
            </div>
          ) : listQuery.isError ? (
            <div className="text-sm text-destructive bg-destructive/10 rounded-lg px-3 py-2">
              Failed to load API keys. Make sure you're signed in.
            </div>
          ) : apiKeys.length === 0 ? (
            <div className="text-center py-8 text-sm text-muted-foreground">
              No API keys yet. Create one above.
            </div>
          ) : (
            <div className="space-y-3">
              {apiKeys.map((key) => (
                <div
                  key={key.id}
                  className="rounded-lg border border-border bg-background/50 p-4 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div
                        className={`size-8 rounded-md flex items-center justify-center ${
                          key.disabled
                            ? "bg-red-500/10"
                            : "bg-emerald-500/10"
                        }`}
                      >
                        <Key
                          className={`size-4 ${
                            key.disabled
                              ? "text-red-400"
                              : "text-emerald-400"
                          }`}
                        />
                      </div>
                      <div>
                        <div className="font-medium text-sm">{key.name}</div>
                        <span
                          className={`text-xs ${
                            key.disabled
                              ? "text-red-400"
                              : "text-emerald-400"
                          }`}
                        >
                          {key.disabled ? "Disabled" : "Active"}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        onClick={() => copyKey(key)}
                        title="Copy API key"
                      >
                        {copiedId === key.id ? (
                          <Check className="size-4 text-emerald-400" />
                        ) : (
                          <Copy className="size-4" />
                        )}
                      </Button>
                      <Button
                        size="sm"
                        variant={key.disabled ? "outline" : "secondary"}
                        onClick={() => toggleMutation.mutate(key)}
                        disabled={toggleMutation.isPending}
                      >
                        {key.disabled ? "Enable" : "Disable"}
                      </Button>
                      <Button
                        size="icon-sm"
                        variant="ghost"
                        onClick={() => deleteMutation.mutate(key.id)}
                        disabled={deleteMutation.isPending}
                        className="text-muted-foreground hover:text-destructive"
                      >
                        <Trash2 className="size-4" />
                      </Button>
                    </div>
                  </div>
                  <div className="font-mono text-xs text-muted-foreground bg-muted/30 rounded-md px-3 py-2 break-all">
                    {key.apiKey}
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </AppShell>
  );
}
