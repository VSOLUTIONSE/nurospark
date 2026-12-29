<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project architecture
- Marketing pages are route files that share the header and footer rendered in `__root.tsx` and read business content from `src/lib/nurospark.ts`; every page a visitor reads (course, counsellor profile, test introduction, career assessment, article) is a route here, and only the final action (applying, booking, answering a test) links to nurospark.com, so applications and results keep reaching the existing business system.
- Define all visual colors and typography as semantic tokens in src/styles.css, so the editorial identity remains consistent.
- Scroll-linked motion uses `motion/react`; entrance reveals use CSS driven by the `useReveal` hook in `src/components/site.tsx` (`data-reveal`), called once in every page, so content stays visible without scripts and under reduced motion.
- Long copied content (course outlines, articles) lives as one JSON file per item under `src/content/`, loaded on demand through `src/lib/content.ts`, so opening one page never loads the whole collection.
