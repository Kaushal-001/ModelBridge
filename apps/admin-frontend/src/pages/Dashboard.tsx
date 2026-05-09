import { useElysiaClientAdmin } from "@/providers/Eden"
import { useQuery } from "@tanstack/react-query"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Box, Server, Link2, Activity } from "lucide-react"

function StatCard({
  label,
  value,
  icon: Icon,
  description,
}: {
  label: string
  value: string | number
  icon: React.ElementType
  description: string
}) {
  return (
    <Card className="relative overflow-hidden">
      <CardHeader className="pb-2">
        <CardDescription className="flex items-center justify-between">
          <span>{label}</span>
          <Icon className="size-4 text-muted-foreground" />
        </CardDescription>
        <CardTitle className="text-3xl font-bold tabular-nums tracking-tight">
          {value}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-xs text-muted-foreground">{description}</p>
      </CardContent>
      <div className="absolute -right-4 -top-4 size-24 rounded-full bg-primary/5" />
    </Card>
  )
}

export function Dashboard() {
  const client = useElysiaClientAdmin()

  const modelsQuery = useQuery({
    queryKey: ["models"],
    queryFn: async () => {
      const { data, error } = await client.models.get()
      if (error) throw error
      return data
    },
  })

  const providersQuery = useQuery({
    queryKey: ["providers"],
    queryFn: async () => {
      const { data, error } = await client.providers.get()
      if (error) throw error
      return data
    },
  })

  const models = modelsQuery.data ?? []
  const providers = providersQuery.data ?? []
  const activeModels = models.filter((m: any) => !m.disabled)
  const activeProviders = providers.filter((p: any) => !p.disabled)

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
        <p className="text-sm text-muted-foreground mt-1">
          System overview and quick stats
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Total Models"
          value={models.length}
          icon={Box}
          description={`${activeModels.length} active`}
        />
        <StatCard
          label="Total Providers"
          value={providers.length}
          icon={Server}
          description={`${activeProviders.length} active`}
        />
        <StatCard
          label="Mappings"
          value="--"
          icon={Link2}
          description="Coming soon"
        />
        <StatCard
          label="System Status"
          value="OK"
          icon={Activity}
          description="All services operational"
        />
      </div>

      {/* Recent items */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Recent Models</CardTitle>
            <CardDescription>Last added models</CardDescription>
          </CardHeader>
          <CardContent>
            {modelsQuery.isLoading ? (
              <div className="text-sm text-muted-foreground">Loading...</div>
            ) : models.length === 0 ? (
              <div className="text-sm text-muted-foreground">No models yet</div>
            ) : (
              <div className="space-y-3">
                {models.slice(0, 5).map((m: any) => (
                  <div
                    key={m.id}
                    className="flex items-center justify-between py-2 border-b border-border last:border-0"
                  >
                    <div className="flex items-center gap-3">
                      <div className="size-8 rounded-md bg-primary/10 flex items-center justify-center">
                        <Box className="size-3.5 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm font-medium">{m.name}</p>
                        <p className="text-xs font-mono text-muted-foreground">
                          {m.slug}
                        </p>
                      </div>
                    </div>
                    <span
                      className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                        m.disabled
                          ? "bg-red-500/10 text-red-400"
                          : "bg-emerald-500/10 text-emerald-400"
                      }`}
                    >
                      {m.disabled ? "Disabled" : "Active"}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Recent Providers</CardTitle>
            <CardDescription>Last added providers</CardDescription>
          </CardHeader>
          <CardContent>
            {providersQuery.isLoading ? (
              <div className="text-sm text-muted-foreground">Loading...</div>
            ) : providers.length === 0 ? (
              <div className="text-sm text-muted-foreground">No providers yet</div>
            ) : (
              <div className="space-y-3">
                {providers.slice(0, 5).map((p: any) => (
                  <div
                    key={p.id}
                    className="flex items-center justify-between py-2 border-b border-border last:border-0"
                  >
                    <div className="flex items-center gap-3">
                      <div className="size-8 rounded-md bg-chart-2/10 flex items-center justify-center">
                        <Server className="size-3.5 text-chart-2" />
                      </div>
                      <div>
                        <p className="text-sm font-medium">{p.name}</p>
                        <p className="text-xs text-muted-foreground truncate max-w-48">
                          {p.website}
                        </p>
                      </div>
                    </div>
                    <span
                      className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                        p.disabled
                          ? "bg-red-500/10 text-red-400"
                          : "bg-emerald-500/10 text-emerald-400"
                      }`}
                    >
                      {p.disabled ? "Disabled" : "Active"}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
