type LoginPageProps = {
  searchParams?: {
    error?: string;
  };
};

export default function LoginPage({ searchParams }: LoginPageProps) {
  const invalid = searchParams?.error === "invalid";

  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-16">
      <div className="panel w-full max-w-md p-8">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">Portfolio CMS</p>
        <h1 className="mt-4 text-3xl font-semibold text-white">Admin Login</h1>
        <p className="mt-3 text-sm text-mist/65">
          Sign in to edit portfolio content stored in <code>/lib/content.ts</code>.
        </p>
        <form action="/api/admin/login" method="POST" className="mt-8 space-y-5">
          <label className="block space-y-2">
            <span className="text-sm text-mist/70">Username</span>
            <input
              name="username"
              type="email"
              required
              className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition focus:border-accent/50"
            />
          </label>
          <label className="block space-y-2">
            <span className="text-sm text-mist/70">Password</span>
            <input
              name="password"
              type="password"
              required
              className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition focus:border-accent/50"
            />
          </label>
          {invalid ? (
            <p className="rounded-2xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">
              Invalid credentials
            </p>
          ) : null}
          <button
            type="submit"
            className="w-full rounded-2xl bg-accent px-5 py-3 text-sm font-semibold text-slate"
          >
            Sign In
          </button>
        </form>
      </div>
    </main>
  );
}

