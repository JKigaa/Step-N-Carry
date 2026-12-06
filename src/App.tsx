export default function App() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background px-6 text-center">
      <span className="rounded-full border border-border px-4 py-1 text-sm text-muted-foreground">
        New project
      </span>
      <h1 className="max-w-xl text-4xl font-bold tracking-tight">
        A clean slate, ready to build
      </h1>
      <p className="max-w-md text-muted-foreground">
        The previous app is archived in the project folder so you can revisit it
        anytime. Tell me what this new app should do and we’ll start shaping it.
      </p>
    </div>
  );
}
