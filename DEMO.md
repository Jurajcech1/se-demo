# SE Demo Cheat-Card — Vercel PR Preview Deployments

**Goal:** In 3 minutes, prove that every pull request gets an automatic, shareable live preview URL — killing the "pull the branch to see the change" tax.

---

## Persona & Pain

- **Who:** Frontend / platform lead at a mid-size SaaS company (~30–80 engineers).
- **Pain:** To review a UI change, reviewers must checkout the branch and run it locally. This is slow, breaks flow, and means visual bugs slip through code review and reach production. PR review latency is high; frontend regressions are caught late (or by customers).
- **What they want:** Reviewers, PMs, and designers see the real, running UI for a PR by clicking one link — before merge.

---

## The One-Line Live Change

In **`app/page.tsx`**, edit the `<h1>` headline (the line directly under the `{/* DEMO EDIT */}` comment):

```tsx
// from:
<h1 ...>Ship changes your team can see — instantly.</h1>
// to:
<h1 ...>Ship changes your team can see — reviewed in seconds.</h1>
```

That single visible word-change is what shows up on the preview URL.

---

## 3-Minute Script Beats

- **0:00–0:30 — Frame the problem.** "Today, to review a UI change your team pulls the branch locally. It's slow and visual bugs reach prod. Watch how a preview URL fixes that."
- **0:30–1:15 — Make the change + open PR.** Edit the `<h1>`, commit, push a branch, open the PR on GitHub. Point out the **Vercel bot comment** appearing with a **preview URL**. Click it — the live change is right there.
- **1:15–2:00 — Show the dashboard.** Switch to the Vercel dashboard → Deployments. Show this deployment tied to the commit/PR, open the **build logs**, note build time.
- **2:00–2:40 — Tie back + ROI.** "Every reviewer now sees the real UI in one click. If review latency drops even a few hours per PR across N PRs/week, that's X engineer-hours/week reclaimed, plus fewer visual regressions in prod."
- **2:40–3:00 — Close.** "Let's run a 2-week pilot on one repo — zero infra changes, just connect the repo."

---

## Exact Click / Command Sequence (live)

Run from inside the project directory.

```bash
# 1. Create a branch
git checkout -b demo/headline

# 2. Edit app/page.tsx — change the <h1> headline (see above)

# 3. Commit
git add app/page.tsx
git commit -m "Update hero headline"

# 4. Push the branch
git push -u origin demo/headline
```

Then in the browser:

1. **Open the PR** on GitHub (GitHub shows a "Compare & pull request" prompt for the pushed branch).
2. **Wait for the Vercel bot comment** to post on the PR (usually 20–60s).
3. **Click the preview URL** in the bot comment → show the live headline change.
4. **Switch to the Vercel dashboard** → Deployments → open this deployment → show build logs.

---

## Objection Handling (one-liners)

- **"We already have Netlify / our own CI."** — "Great, this drops in alongside it. The difference is zero-config preview URLs per PR with the bot comment inline in review — no pipeline to maintain."
- **"Security / SSO on previews?"** — "Preview deployments can be gated behind Vercel Authentication / SSO so only your org can open them; they're not public unless you choose."
- **"Our builds are complex / it's a monorepo."** — "Vercel supports monorepos with per-project root directories, build/install command overrides, and remote build caching (Turborepo) to keep builds fast."

---

## Backup Plan (if live demo breaks)

- Have a **Loom recording** of the full flow ready.
- Keep a **pinned browser tab** with a known-working preview URL + a screenshot of the Vercel bot comment.
- If GitHub/Vercel is slow, narrate over the Loom instead of waiting on a live build.

---

## GitHub + Vercel Setup Commands (run once, before the demo)

From inside the project directory:

```bash
# Create the GitHub repo from this local project and push (GitHub CLI)
gh repo create se-demo --public --source=. --push
```

Alternative (no `gh`): create an empty repo on github.com, then:

```bash
git remote add origin <your-repo-url>
git push -u origin main
```

Then deploy:

1. Go to **https://vercel.com/new**
2. **Import** the repo.
3. Deploy with **defaults** (Next.js is auto-detected).

Once connected, Vercel automatically builds a **preview deployment for every future PR** — which is the whole demo.
