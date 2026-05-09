import { useElysiaClientAdmin } from "@/providers/Eden"
import { useMutation } from "@tanstack/react-query"
import { useRef } from "react"
import toast from "react-hot-toast"
import { useNavigate, Link } from "react-router"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Zap, ArrowRight, Loader2 } from "lucide-react"

export function Signup() {
  const emailRef = useRef<HTMLInputElement>(null)
  const passwordRef = useRef<HTMLInputElement>(null)
  const elysiaClientAdmin = useElysiaClientAdmin()
  const navigate = useNavigate()

  const signupMutation = useMutation({
    mutationFn: async ({ email, password }: { email: string; password: string }) => {
      let { response, error } = await elysiaClientAdmin["admin-auth"]["sign-up"].post({ email, password })
      if (error) throw error
      return response
    },
    onError: (error: any) => {
      if (error.status === 400) {
        toast.error("This email is already registered. Try signing in.")
      } else {
        toast.error("Server is unreachable. Please try later.")
      }
    },
    onSuccess: () => {
      toast.success("Account created! Redirecting...")
      setTimeout(() => navigate("/signin"), 1000)
    },
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    signupMutation.mutate({
      email: emailRef.current!.value,
      password: passwordRef.current!.value,
    })
  }

  return (
    <div className="min-h-screen bg-background bg-grid flex items-center justify-center p-4">
      <div className="w-full max-w-sm space-y-8">
        {/* Logo */}
        <div className="text-center space-y-2">
          <div className="size-12 rounded-xl bg-primary/15 flex items-center justify-center mx-auto glow-primary">
            <Zap className="size-6 text-primary" />
          </div>
          <h1 className="text-2xl font-semibold tracking-tight">Create Account</h1>
          <p className="text-sm text-muted-foreground">Set up your admin credentials</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Email
            </label>
            <Input
              placeholder="admin@example.com"
              type="email"
              ref={emailRef}
              autoComplete="email"
              className="h-11 bg-card border-border"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Password
            </label>
            <Input
              placeholder="Create a strong password"
              type="password"
              ref={passwordRef}
              autoComplete="new-password"
              className="h-11 bg-card border-border"
            />
          </div>

          <Button
            type="submit"
            className="w-full h-11 glow-primary"
            disabled={signupMutation.isPending}
          >
            {signupMutation.isPending ? (
              <Loader2 className="size-4 animate-spin" />
            ) : (
              <>
                Create Account
                <ArrowRight className="size-4" />
              </>
            )}
          </Button>
        </form>

        <p className="text-center text-sm text-muted-foreground">
          Already have an account?{" "}
          <Link to="/signin" className="text-primary hover:underline font-medium">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  )
}
