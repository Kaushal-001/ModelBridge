import { useElysiaClientAdmin } from "@/providers/Eden"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { useState } from "react"
import toast from "react-hot-toast"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Plus, X, Link2, Loader2 } from "lucide-react"

function AddMappingModal({ onClose }: { onClose: () => void }) {
  const elysiaClientAdmin = useElysiaClientAdmin()
  const queryClient = useQueryClient()

  const [modelId, setModelId] = useState("")
  const [providerId, setProviderId] = useState("")
  const [providerModelName, setProviderModelName] = useState("")
  const [inputTokenCost, setInputTokenCost] = useState("")
  const [outputTokenCost, setOutputTokenCost] = useState("")

  const createMutation = useMutation({
    mutationFn: async () => {
      const { error } = await elysiaClientAdmin.mapping.post({
        modelId: Number(modelId),
        providerId: Number(providerId),
        providerModelName,
        inputTokenCost: Number(inputTokenCost),
        outputTokenCost: Number(outputTokenCost),
      })
      if (error) throw error
    },
    onSuccess: () => {
      toast.success("Mapping created")
      queryClient.invalidateQueries({ queryKey: ["mappings"] })
      onClose()
    },
    onError: () => toast.error("Failed to create mapping"),
  })

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-card border border-border rounded-xl w-[420px] shadow-2xl">
        <div className="flex items-center justify-between px-6 py-4 border-b border-border">
          <h2 className="text-base font-semibold">Add Mapping</h2>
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
              Model ID
            </label>
            <Input
              placeholder="e.g. 1"
              value={modelId}
              onChange={(e) => setModelId(e.target.value)}
              className="bg-background"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Provider ID
            </label>
            <Input
              placeholder="e.g. 1"
              value={providerId}
              onChange={(e) => setProviderId(e.target.value)}
              className="bg-background"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Provider Model Name
            </label>
            <Input
              placeholder="e.g. gpt-4o-2024-08-06"
              value={providerModelName}
              onChange={(e) => setProviderModelName(e.target.value)}
              className="bg-background font-mono text-sm"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Input Token Cost
              </label>
              <Input
                placeholder="e.g. 250"
                value={inputTokenCost}
                onChange={(e) => setInputTokenCost(e.target.value)}
                className="bg-background"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Output Token Cost
              </label>
              <Input
                placeholder="e.g. 1000"
                value={outputTokenCost}
                onChange={(e) => setOutputTokenCost(e.target.value)}
                className="bg-background"
              />
            </div>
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

type MappingType = {
  id: number
  modelId: number
  providerId: number
  providerModelName: string
  inputTokenCost: number
  outputTokenCost: number
  disabled: boolean
}

export function Mapping() {
  const elysiaClientAdmin = useElysiaClientAdmin()
  const queryClient = useQueryClient()
  const [isModalOpen, setIsModalOpen] = useState(false)

  const mappingsQuery = useQuery<MappingType[]>({
    queryKey: ["mappings"],
    queryFn: async () => {
      const { data, error } = await elysiaClientAdmin.mapping.get()
      if (error) throw error
      return data
    },
  })

  const mappings = mappingsQuery.data ?? []

  const toggleMutation = useMutation({
    mutationFn: async ({ id, disabled }: { id: number; disabled: boolean }) => {
      const { error } = await elysiaClientAdmin.mapping({ id }).patch({ disabled })
      if (error) throw error
    },
    onSuccess: () => {
      toast.success("Mapping updated")
      queryClient.invalidateQueries({ queryKey: ["mappings"] })
    },
    onError: () => toast.error("Failed to update mapping"),
  })

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Mappings</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Configure model-to-provider mappings
          </p>
        </div>
        <Button onClick={() => setIsModalOpen(true)} className="glow-primary">
          <Plus className="size-4" />
          Add Mapping
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Link2 className="size-4 text-primary" />
            All Mappings
          </CardTitle>
          <CardDescription>
            {mappingsQuery.isLoading
              ? "Loading mappings..."
              : mappings.length === 0
              ? "No mappings found"
              : `${mappings.length} mapping${mappings.length !== 1 ? "s" : ""} configured`}
          </CardDescription>
        </CardHeader>

        <CardContent>
          {mappingsQuery.isLoading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="size-5 animate-spin text-muted-foreground" />
            </div>
          ) : mappings.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground text-sm">
              No mappings yet. Click "Add Mapping" to create one.
            </div>
          ) : (
            <div className="rounded-lg border border-border overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-muted/30">
                    <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Model ID
                    </th>
                    <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Provider ID
                    </th>
                    <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Provider Model
                    </th>
                    <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Input Cost
                    </th>
                    <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Output Cost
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
                  {mappings.map((m) => (
                    <tr
                      key={m.id}
                      className="border-b border-border last:border-0 hover:bg-muted/20 transition-colors"
                    >
                      <td className="px-4 py-3.5 text-muted-foreground tabular-nums">
                        {m.modelId}
                      </td>
                      <td className="px-4 py-3.5 text-muted-foreground tabular-nums">
                        {m.providerId}
                      </td>
                      <td className="px-4 py-3.5">
                        <code className="text-xs font-mono bg-muted/50 px-2 py-0.5 rounded text-muted-foreground">
                          {m.providerModelName}
                        </code>
                      </td>
                      <td className="px-4 py-3.5 text-muted-foreground tabular-nums">
                        {m.inputTokenCost}
                      </td>
                      <td className="px-4 py-3.5 text-muted-foreground tabular-nums">
                        {m.outputTokenCost}
                      </td>
                      <td className="px-4 py-3.5">
                        <span
                          className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full ${
                            m.disabled
                              ? "bg-red-500/10 text-red-400"
                              : "bg-emerald-500/10 text-emerald-400"
                          }`}
                        >
                          <span
                            className={`size-1.5 rounded-full ${
                              m.disabled ? "bg-red-400" : "bg-emerald-400"
                            }`}
                          />
                          {m.disabled ? "Disabled" : "Active"}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 text-right">
                        <Button
                          size="sm"
                          variant={m.disabled ? "outline" : "destructive"}
                          onClick={() =>
                            toggleMutation.mutate({
                              id: m.id,
                              disabled: !m.disabled,
                            })
                          }
                        >
                          {m.disabled ? "Enable" : "Disable"}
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

      {isModalOpen && <AddMappingModal onClose={() => setIsModalOpen(false)} />}
    </div>
  )
}
