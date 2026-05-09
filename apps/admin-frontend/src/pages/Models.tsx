import { useElysiaClientAdmin } from "@/providers/Eden"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { useState } from "react"
import toast from "react-hot-toast"
import { Plus, X, Box, Loader2 } from "lucide-react"

function AddModelModal({ onClose }: { onClose: () => void }) {
  const elysiaClientAdmin = useElysiaClientAdmin()
  const queryClient = useQueryClient()

  const [name, setName] = useState("")
  const [slug, setSlug] = useState("")
  const [companyId, setCompanyId] = useState("")

  const createMutation = useMutation({
    mutationFn: async () => {
      const { error } = await elysiaClientAdmin.models.post({
        name,
        slug,
        companyId: Number(companyId),
      })
      if (error) throw error
    },
    onSuccess: () => {
      toast.success("Model created")
      queryClient.invalidateQueries({ queryKey: ["models"] })
      onClose()
    },
    onError: () => toast.error("Failed to create model"),
  })

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-card border border-border rounded-xl w-[420px] shadow-2xl">
        <div className="flex items-center justify-between px-6 py-4 border-b border-border">
          <h2 className="text-base font-semibold">Add Model</h2>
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
              Model Name
            </label>
            <Input
              placeholder="e.g. GPT-4o"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="bg-background"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Slug
            </label>
            <Input
              placeholder="e.g. gpt-4o"
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              className="bg-background font-mono text-sm"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Company ID
            </label>
            <Input
              placeholder="e.g. 1"
              value={companyId}
              onChange={(e) => setCompanyId(e.target.value)}
              className="bg-background"
            />
          </div>
        </div>

        <div className="flex justify-end gap-2 px-6 py-4 border-t border-border">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button
            onClick={() => createMutation.mutate()}
            disabled={createMutation.isPending}
          >
            {createMutation.isPending ? (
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

export function Models() {
  const elysiaClientAdmin = useElysiaClientAdmin()
  const queryClient = useQueryClient()
  const [isModalOpen, setIsModalOpen] = useState(false)

  const modelsQuery = useQuery({
    queryKey: ["models"],
    queryFn: async () => {
      const { data, error } = await elysiaClientAdmin.models.get()
      if (error) throw error
      return data
    },
  })

  const models = modelsQuery.data ?? []

  const disableMutation = useMutation({
    mutationFn: async ({ id, disabled }: { id: number; disabled: boolean }) => {
      const { error } = await elysiaClientAdmin.models({ id }).patch({ disabled })
      if (error) throw error
    },
    onSuccess: () => {
      toast.success("Model updated")
      queryClient.invalidateQueries({ queryKey: ["models"] })
    },
    onError: () => toast.error("Failed to update model"),
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Models</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Manage all available AI models
          </p>
        </div>
        <Button onClick={() => setIsModalOpen(true)} className="glow-primary">
          <Plus className="size-4" />
          Add Model
        </Button>
      </div>

      {/* Table */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Box className="size-4 text-primary" />
            All Models
          </CardTitle>
          <CardDescription>
            {modelsQuery.isLoading
              ? "Loading models..."
              : models.length === 0
              ? "No models found"
              : `${models.length} model${models.length !== 1 ? "s" : ""} registered`}
          </CardDescription>
        </CardHeader>

        <CardContent>
          {modelsQuery.isLoading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="size-5 animate-spin text-muted-foreground" />
            </div>
          ) : models.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground text-sm">
              No models yet. Click "Add Model" to create one.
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
                    <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Status
                    </th>
                    <th className="text-right px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {models.map((model: any) => (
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
                      <td className="px-4 py-3.5 text-muted-foreground tabular-nums">
                        {model.companyId}
                      </td>
                      <td className="px-4 py-3.5">
                        <span
                          className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full ${
                            model.disabled
                              ? "bg-red-500/10 text-red-400"
                              : "bg-emerald-500/10 text-emerald-400"
                          }`}
                        >
                          <span
                            className={`size-1.5 rounded-full ${
                              model.disabled ? "bg-red-400" : "bg-emerald-400"
                            }`}
                          />
                          {model.disabled ? "Disabled" : "Active"}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 text-right">
                        <Button
                          size="sm"
                          variant={model.disabled ? "outline" : "destructive"}
                          onClick={() =>
                            disableMutation.mutate({
                              id: model.id,
                              disabled: !model.disabled,
                            })
                          }
                        >
                          {model.disabled ? "Enable" : "Disable"}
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

      {isModalOpen && <AddModelModal onClose={() => setIsModalOpen(false)} />}
    </div>
  )
}
