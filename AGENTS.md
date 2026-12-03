<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep the one-page section navigation visible at every screen size using TanStack hash links; Blog remains a separate route.
- Present extended biography and skills through the shared single-open accordion, keeping the initial About view compact.
- i18n is URL-based: pages live under src/routes/{-$locale}/ with explicit /de, /en, /es and unprefixed German fallback; texts live in src/locales/*.ts; native route head() adds self-canonical and bidirectional hreflang via seoLinks(), avoiding a competing Helmet manager.
- CMS uses separate draft fields and published snapshots with timestamp-derived scheduled visibility, so autosaves never expose unfinished edits and publishing needs no permanent polling job.
- CMS writes use authenticated server functions and admin RLS; private media is served only after a published-snapshot reference check, preventing draft image exposure.
- Public blog media uses a server-created publishable client and snapshot-scoped storage SELECT RLS with exact references and trusted GET download/info request paths; this preserves the proxy's metadata preflight while denying anonymous listing without privileged keys.
- Blog translations share a group ID but have independent content, slugs, SEO and publication states; public links reference published translations only.
- Prerender only enumerated public locale pages with automatic discovery disabled; build the prerender server with the fetch-exporting `cloudflare-module` preset into `.output/server` (node-server opens a listener that hangs the build) so no Worker lands in `.output/public`; build phases are timestamped and verified before finishing, and verify HTML/assets in postbuild. CMS functions, private media and the dynamic sitemap still require separately hosted server output.
- Gate public CMS loaders, blog links, blog previews and auth subscriptions behind `PUBLIC_CMS_ENABLED`; static deployment disables it and redirects old blog URLs while preserving the original CMS for restoration.
- Router uses `trailingSlash: "always"` and German links pass `locale: undefined`, so every internal link, canonical, hreflang and sitemap URL is the same slash URL Cloudflare serves without redirect.
- AI blog translation runs fully server-side (translate.functions.ts → translate.server.ts) and only writes via the atomic cms_apply_translation RPC after skeleton/attribute/number validation in the pure translate-html.ts, so failed or incomplete translations never persist.
- Website copy stays default in src/locales/*.ts; the dashboard (/admin/texte) stores per-locale string overrides by dotted path in `site_texts`, merged via the root loader into getDict/useI18n, so code defaults remain the fallback and new pages become editable by adding their locale keys (plus a PAGE_GROUPS entry in src/lib/site-texts/core.ts).
- CMS access: `user_roles.role` is `admin` (everything incl. team) or `editor` limited to `permissions` areas; RLS and server functions check `cms_can(area)` / `cms_is_member()` while team management stays on `cms_is_admin()`, so the UI filter in AdminShell is cosmetic and the database is the real gate. New dashboard areas need an entry in src/lib/cms/access.ts plus matching policies.
- Translation provider order: LOVABLE_API_KEY (Lovable AI, preview) → DEEPL_API_KEY (free tier, self-hosted Cloudflare) → OPENAI_API_KEY; DeepL output still passes the same validation before saving. Why: the Cloudflare Worker has no Lovable key and DeepL Free costs nothing.
- Home section anchors are per-language via src/lib/anchors.ts (DE ids kept as hidden legacy targets) so URLs read natively and old links keep working.
