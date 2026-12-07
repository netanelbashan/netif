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
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->
# AGENTS
- Business contact details (name, WhatsApp, phone, email) live in src/lib/site.ts so they change in one place.
- Featured client projects share src/lib/projects.ts across home and work pages so additions stay consistent.
- Contact form inserts directly into contact_submissions via an anon insert-only RLS policy; nobody anonymous can read it.
- Hebrew/English: text is inline t(he, en) via useLang() from src/lib/i18n.tsx; choice saved in localStorage and sets html lang/dir, Hebrew is the default so SSR stays RTL.
- The homepage introduction uses a single text-only grid track in both languages; shared branding remains in the header and footer.
- The shared BrandMark renders the uploaded CDN logo without cropping; the browser icon is a separately downsized public PNG so favicon requests work outside the app asset flow. The header shows the wordmark logo alone, without repeating the business name as text, because the logo already spells it.
