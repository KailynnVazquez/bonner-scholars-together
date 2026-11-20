// Full-screen welcome shown briefly after a successful sign-in.
export function WelcomeTransition({ name }: { name: string }) {
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-hero text-primary-foreground animate-in fade-in duration-500">
      <div className="text-center animate-in zoom-in-95 slide-in-from-bottom-4 duration-700">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-accent font-display text-3xl font-bold text-accent-foreground">B</span>
        <p className="mt-6 text-sm opacity-80">Signed in</p>
        <h1 className="mt-1 font-display text-3xl font-semibold">Welcome, {name} ✨</h1>
        <div className="mx-auto mt-6 h-1 w-40 overflow-hidden rounded-full bg-primary-foreground/20">
          <div className="h-full w-full origin-left animate-[welcome-bar_1.6s_ease-out_forwards] bg-accent" />
        </div>
      </div>
    </div>
  );
}
