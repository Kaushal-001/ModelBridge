import { useElysiaClientAdmin } from "@/providers/Eden"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { useState } from "react"
import toast from "react-hot-toast"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Plus, X, Server, Loader2, ExternalLink } from "lucide-react"

function AddProviderModal({ onClose }: { onClose: () => void }) {
  const elysiaClientAdmin = useElysiaClientAdmin()
  const queryClient = useQueryClient()

  const [name, setName] = useState("")
  const [website, setWebsite] = useState("")

  const createProviderMutation = useMutation({
    mutationFn: async () => {
      const { error } = await elysiaClientAdmin.providers.post({ name, website })
      if (error) throw error
    },
    onSuccess: () => {
      toast.success("Provider created")
      queryClient.invalidateQueries({ queryKey: ["providers"] })
      onClose()
    },
    onError: () => toast.error("Failed to create provider"),
  })

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-card border border-border rounded-xl w-[420px] shadow-2xl">
        <div className="flex items-center justify-between px-6 py-4 border-b border-border">
          <h2 className="text-base font-semibold">Add Provider</h2>
          <button
            onClick={onClose}
            className="size-8 rounded-md flex items-center justify-center hover:bg-accent transition-colors"
          >
            <X className="size-4 text-muted-foreground" />
          </button>
        </div>

        <div className="px-6 py-5 space-y-4">
          <div className="space-y-2">
            <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Provider Name
            </label>
            <Input
              placeholder="e.g. OpenAI"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="bg-background"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Website URL
            </label>
            <Input
              placeholder="e.g. https://openai.com"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              className="bg-background"
            />
          </div>
        </div>

        <div className="flex justify-end gap-2 px-6 py-4 border-t border-border">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button
            onClick={() => createProviderMutation.mutate()}
            disabled={createProviderMutation.isPending}
          >
            {createProviderMutation.isPending ? (
              <Loader2 className="size-4 animate-spin" />
            ) : (
              "Create"
            )}
          </Button>
        </div>
      </div>
    </div>
  )
}

type ProviderType = {
  id: number
  name: string
  website: string
  disabled: boolean
  deleted: boolean
}

export function Provider() {
  const elysiaClientAdmin = useElysiaClientAdmin()
  const queryClient = useQueryClient()
  const [isModalOpen, setIsModalOpen] = useState(false)

  const providersQuery = useQuery<ProviderType[]>({
    queryKey: ["providers"],
    queryFn: async () => {
      const { data, error } = await elysiaClientAdmin.providers.get()
      if (error) throw error
      return data
    },
  })

  const providers = providersQuery?.data ?? []

  const disableProviderMutation = useMutation({
    mutationFn: async ({ id, disabled }: { id: number; disabled: boolean }) => {
      const { error } = await elysiaClientAdmin.providers({ id }).patch({ disabled })
      if (error) throw error
    },
    onSuccess: () => {
      toast.success("Provider updated")
      queryClient.invalidateQueries({ queryKey: ["providers"] })
    },
    onError: () => toast.error("Failed to update provider"),
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Providers</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Manage AI service providers
          </p>
        </div>
        <Button onClick={() => setIsModalOpen(true)} className="glow-primary">
          <Plus className="size-4" />
          Add Provider
        </Button>
      </div>

      {/* Table */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Server className="size-4 text-primary" />
            All Providers
          </CardTitle>
          <CardDescription>
            {providersQuery.isLoading
              ? "Loading providers..."
              : providers.length === 0
              ? "No providers found"
              : `${providers.length} provider${providers.length !== 1 ? "s" : ""} registered`}
          </CardDescription>
        </CardHeader>

        <CardContent>
          {providersQuery.isLoading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="size-5 animate-spin text-muted-foreground" />
            </div>
          ) : providers.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground text-sm">
              No providers yet. Click "Add Provider" to create one.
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
                      Website
                    </th>
                    <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Status
                    </th>
                    <th className="text-right px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {providers.map((p) => (
                    <tr
                      key={p.id}
                      className="border-b border-border last:border-0 hover:bg-muted/20 transition-colors"
                    >
                      <td className="px-4 py-3.5 font-medium">{p.name}</td>
                      <td className="px-4 py-3.5">
                        <a
                          href={p.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-muted-foreground hover:text-primary transition-colors inline-flex items-center gap-1.5 text-sm"
                        >
                          {p.website}
                          <ExternalLink className="size-3" />
                        </a>
                      </td>
                      <td className="px-4 py-3.5">
                        <span
                          className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full ${
                            p.disabled
                              ? "bg-red-500/10 text-red-400"
                              : "bg-emerald-500/10 text-emerald-400"
                          }`}
                        >
                          <span
                            className={`size-1.5 rounded-full ${
                              p.disabled ? "bg-red-400" : "bg-emerald-400"
                            }`}
                          />
                          {p.disabled ? "Disabled" : "Active"}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 text-right">
                        <Button
                          size="sm"
                          variant={p.disabled ? "outline" : "destructive"}
                          onClick={() =>
                            disableProviderMutation.mutate({
                              id: p.id,
                              disabled: !p.disabled,
                            })
                          }
                        >
                          {p.disabled ? "Enable" : "Disable"}
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>

      {isModalOpen && <AddProviderModal onClose={() => setIsModalOpen(false)} />}
    </div>
  )
}
