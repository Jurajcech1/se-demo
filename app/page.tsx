export default function Home() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center bg-black px-6 py-24 text-center text-zinc-50">
      <main className="flex w-full max-w-2xl flex-col items-center gap-8">
        <span className="rounded-full border border-white/15 px-4 py-1 text-xs font-medium uppercase tracking-widest text-zinc-400">
          Preview deployments demo
        </span>

        {/* DEMO EDIT: change this headline text live during the demo */}
        <h1 className="text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
          Ship changes your team can see and preview — instantly.
        </h1>

        <p className="max-w-xl text-lg leading-8 text-zinc-400">
          Every pull request gets its own live preview URL. Reviewers click a
          link and see the real UI — no branch pulling, no local setup, no
          guesswork.
        </p>

        <div className="flex flex-col gap-4 sm:flex-row">
          <a
            href="https://vercel.com/new"
            className="flex h-12 items-center justify-center rounded-full bg-zinc-50 px-8 text-base font-medium text-black transition-colors hover:bg-zinc-200"
          >
            Get started
          </a>
          <a
            href="https://vercel.com/docs/deployments/preview-deployments"
            className="flex h-12 items-center justify-center rounded-full border border-white/20 px-8 text-base font-medium text-zinc-50 transition-colors hover:bg-white/10"
          >
            How previews work
          </a>
        </div>
      </main>
    </div>
  );
}
