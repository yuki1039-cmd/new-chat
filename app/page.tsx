export default function Home() {
  const hasEnv =
    Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL) &&
    Boolean(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);

  return (
    <main className="page">
      <section className="hero">
        <p className="eyebrow">Next.js + Supabase + Vercel</p>
        <h1>Minimal starter for shared development</h1>
        <p className="lead">
          A clean starting point for building with GitHub, deploying on Vercel, and
          connecting to Supabase.
        </p>
        <div className="status" data-ready={hasEnv}>
          <span className="dot" />
          {hasEnv
            ? "Supabase environment variables are configured"
            : "Add your Supabase values to .env.local to continue"}
        </div>
      </section>

      <section className="cardGrid">
        <article className="card">
          <h2>1. GitHub</h2>
          <p>Push this folder to GitHub and use it as the shared source of truth.</p>
        </article>
        <article className="card">
          <h2>2. Vercel</h2>
          <p>Import the repository into Vercel to enable automatic deployments.</p>
        </article>
        <article className="card">
          <h2>3. Supabase</h2>
          <p>Copy the project URL and API key from Supabase into your environment.</p>
        </article>
      </section>
    </main>
  );
}
