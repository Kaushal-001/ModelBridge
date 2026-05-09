import { NavLink, Outlet, useNavigate } from "react-router"
import { useElysiaClientAdmin } from "@/providers/Eden"
import { useMutation } from "@tanstack/react-query"
import toast from "react-hot-toast"
import {
  LayoutDashboard,
  Box,
  Server,
  Link2,
  LogOut,
  Zap,
} from "lucide-react"

const navItems = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/models", label: "Models", icon: Box },
  { to: "/provider", label: "Providers", icon: Server },
  { to: "/mapping", label: "Mappings", icon: Link2 },
]

export function Layout() {
  const client = useElysiaClientAdmin()
  const navigate = useNavigate()

  const logoutMutation = useMutation({
    mutationFn: async () => {
      const { error } = await (client as any)["admin-auth"]["sign-out"].post()
      if (error) throw error
    },
    onSuccess: () => {
      toast.success("Signed out")
      navigate("/signin")
    },
    onError: () => {
      navigate("/signin")
    },
  })

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 shrink-0 bg-sidebar border-r border-sidebar-border flex flex-col">
        {/* Logo */}
        <div className="h-16 flex items-center gap-3 px-6 border-b border-sidebar-border">
          <div className="size-8 rounded-lg bg-primary/20 flex items-center justify-center">
            <Zap className="size-4 text-primary" />
          </div>
          <div>
            <span className="font-semibold text-sm tracking-tight text-sidebar-foreground">
              ModelBridge
            </span>
            <span className="block text-[10px] font-medium uppercase tracking-widest text-muted-foreground">
              Admin
            </span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-4 space-y-1">
          {navItems.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                  isActive
                    ? "bg-sidebar-accent text-sidebar-primary glow-primary"
                    : "text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-sidebar-accent/50"
                }`
              }
            >
              <Icon className="size-4" />
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Bottom */}
        <div className="px-3 py-4 border-t border-sidebar-border">
          <button
            onClick={() => logoutMutation.mutate()}
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-sidebar-foreground/70 hover:text-red-400 hover:bg-sidebar-accent/50 transition-all w-full"
          >
            <LogOut className="size-4" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-auto">
        <div className="p-8 max-w-6xl">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
