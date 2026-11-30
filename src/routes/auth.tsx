import { isSpelmanEmail, SPELMAN_EMAIL_ERROR } from "@/lib/bonner/email-domain";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";
import { WelcomeTransition } from "@/components/bonner/WelcomeTransition";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Sign in — BonnerConnect" },
      { name: "description", content: "Sign in or create your BonnerConnect account for Spelman Bonner Scholars." },
      { property: "og:title", content: "Sign in — BonnerConnect" },
      { property: "og:description", content: "Sign in or create your BonnerConnect account for Spelman Bonner Scholars." },
    ],
  }),
  component: AuthPage,
});

type Mode = "signin" | "signup" | "forgot";

function AuthPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<Mode>("signin");
  const [busy, setBusy] = useState(false);
  const [welcome, setWelcome] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  async function submit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      if (mode === "signin") {
        const { data, error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        const { data: p } = await supabase.from("profiles").select("username").eq("id", data.user.id).maybeSingle();
        setWelcome(p?.username ?? "Scholar");
        setTimeout(() => navigate({ to: "/", replace: true }), 1800);
      } else if (mode === "signup") {
        if (username.trim().length < 3) throw new Error("Username must be at least 3 characters");
        if (!isSpelmanEmail(email)) throw new Error(SPELMAN_EMAIL_ERROR);
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: { emailRedirectTo: window.location.origin, data: { username: username.trim() } },
        });
        if (error) throw error;
        toast.success("Account created! Check your email to confirm, then sign in.");
        setMode("signin");
      } else {
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: `${window.location.origin}/reset-password`,
        });
        if (error) throw error;
        toast.success("Check your email for a link to reset your password.");
        setMode("signin");
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setBusy(false);
    }
  }

  if (welcome) return <WelcomeTransition name={welcome} />;

  const titles = { signin: "Welcome back", signup: "Create your account", forgot: "Forgot password" };
  return (
    <div className="flex min-h-screen items-center justify-center bg-hero px-4 py-10">
      <div className="w-full max-w-sm rounded-3xl bg-card p-6 shadow-card">
        <div className="flex items-center gap-2">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-hero font-display text-lg font-bold text-primary-foreground">B</span>
          <span className="font-display text-xl font-semibold text-primary">Bonner<span className="text-accent-foreground">Connect</span></span>
        </div>
        <h1 className="mt-6 font-display text-2xl font-semibold">{titles[mode]}</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {mode === "forgot" ? "We'll email you a link to set a new password." : "Spelman College Bonner Scholars"}
        </p>
        <form onSubmit={submit} className="mt-6 space-y-4">
          {mode === "signup" && (
            <div className="space-y-1.5">
              <Label htmlFor="username">Username</Label>
              <Input id="username" required value={username} onChange={(e) => setUsername(e.target.value)} autoComplete="username" />
            </div>
          )}
          <div className="space-y-1.5">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
          </div>
          {mode !== "forgot" && (
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Password</Label>
                {mode === "signin" && (
                  <button type="button" className="text-xs font-medium text-primary" onClick={() => setMode("forgot")}>Forgot password?</button>
                )}
              </div>
              <Input id="password" type="password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} autoComplete={mode === "signup" ? "new-password" : "current-password"} />
            </div>
          )}
          <Button type="submit" className="w-full rounded-full" disabled={busy}>
            {busy ? "Please wait…" : mode === "signin" ? "Sign in" : mode === "signup" ? "Create account" : "Send reset link"}
          </Button>
        </form>
        <p className="mt-5 text-center text-sm text-muted-foreground">
          {mode === "signin" ? (
            <>New here? <button className="font-medium text-primary" onClick={() => setMode("signup")}>Create account</button></>
          ) : (
            <button className="font-medium text-primary" onClick={() => setMode("signin")}>Back to sign in</button>
          )}
        </p>
      </div>
    </div>
  );
}
