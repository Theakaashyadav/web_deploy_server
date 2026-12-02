# Websynk landing page

Websynk Technologies has a homepage, services overview and seven service details, About, Industries, Process and Contact. Legacy service URLs redirect to their closest equivalents.

The Next.js App Router, React, TypeScript and CSS Modules setup provides route-specific metadata, structured data, robots and a generated sitemap for the canonical public pages.

## Run and verify

Use Node.js 22.18 or newer. Run `npm ci` and `npm run dev` from this repository. Local address: http://127.0.0.1:3100. The runner refuses occupied ports and protects the separate Avynex project on port 3000.

Run `npm run typecheck`, `npm test`, `npm run build` and `npm run test:integration`. After building, `npm run preview` serves the production build locally. Browser checks cover seven widths, the persistent contact controls, menu, enquiry validation and inline policies. Generated verification artifacts are ignored under tests/artifacts; no enquiry is sent.

## Hosting

Hostinger automatically deploys the GitHub main branch. Build: `npm run build`; output: `apps/dashboard/.next`; start command when needed: `npm start`. Production respects PORT and binds to 0.0.0.0; WEBSYNK_HOST can override it. The workspace path is retained for hosting compatibility.

The canonical origin is https://websynk.in. Set WEBSYNK_NOINDEX=true before building staging hosts; leave it false for production. Set GOOGLE_SITE_VERIFICATION only to a genuine owner-provided value. Google Tag Manager container GTM-P7S6T33L is installed; its account configuration is managed separately.

Call and WhatsApp links use +91 91150 82252. The consultation form validates the fields and prepares a WhatsApp draft in the browser. The visitor reviews and sends the message in WhatsApp.

## GTM conversion events

All events intentionally exclude names, telephone numbers and project text:

- `click_call`: a tracked telephone link is selected.
- `click_whatsapp`: a tracked WhatsApp contact link is selected.
- `form_start`: the visitor first interacts with the consultation form (`form_name`).
- `form_draft_ready`: a valid WhatsApp draft is prepared (`form_name`).
- `cta_click`: a tracked primary consultation CTA is selected.

## Content and launch checklist

- Replace `[ADD EMAIL]` in `lib/agency.ts` with the verified public email.
- Add verified team entries to `team` in `lib/content.ts` (`[ADD REAL TEAM MEMBER]`).
- Add verified case studies to `portfolio` (`[ADD REAL CASE STUDY]`), including only evidenced results.
- Add verified reviews to `reviews` (`[ADD REAL REVIEW]`) before enabling review content or schema.
- Add genuine social profiles to structured data only when supplied (`[ADD SOCIAL LINKS]`).
- Supply evidence for the retained “2,000+ projects delivered” claim.

After deployment, submit `/sitemap.xml` in Google Search Console, validate representative schemas in Google Rich Results Test, run PageSpeed Insights against production, configure GTM tags/triggers for the five events above, and claim or verify the real Google Business Profile.

No database, API, deployment worker or administrator is required. Git history retains the earlier implementation. Cleanup is scoped to this repository; the separate Avynex project is outside scope.
