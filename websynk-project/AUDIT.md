# Websynk pre-change audit

Next.js App Router renders React and TypeScript with CSS Modules and global CSS. The shared metadata helper supplies canonicals and social tags. Social previews use one PNG and body copy uses system Arial. App Router handlers generate robots and sitemap.

| URL | File (under apps/dashboard) | Baseline |
| --- | --- | --- |
+| / | app/page.tsx | 200, production HTML |
| /services/ | app/services/page.tsx | 200, production HTML |
| /about/ | app/about/page.tsx | 200, production HTML |
| /contact/ | app/contact/page.tsx | 200, production HTML |
| /portfolio/ | app/portfolio/page.tsx | 200, production HTML |
| /blog/ | app/blog/page.tsx | 200, production HTML |
| /privacy-policy/ | app/privacy-policy/page.tsx | 200, production HTML |
| /terms-and-conditions/ | app/terms-and-conditions/page.tsx | 200, production HTML |
| /website-development-company-greater-noida/ | app/[service]/page.tsx | 200, production HTML |
| /digital-marketing-agency-greater-noida/ | app/[service]/page.tsx | 200, production HTML |
| /seo-services-greater-noida/ | app/[service]/page.tsx | 200, production HTML |
| /ecommerce-website-development-noida/ | app/[service]/page.tsx | 200, production HTML |
| /google-ads-management-noida/ | app/[service]/page.tsx | 200, production HTML |
| /meta-ads-agency-noida/ | app/[service]/page.tsx | 200, production HTML |
| /app-development-noida/ | app/[service]/page.tsx | 200, production HTML |
| /website-maintenance-services/ | app/[service]/page.tsx | 200, production HTML |
| /branding-ui-ux-design-noida/ | app/[service]/page.tsx | 200, production HTML |
| /blog/website-development-cost-greater-noida/ | app/blog/[slug]/page.tsx | 200, production HTML |
| /blog/local-seo-checklist-greater-noida/ | app/blog/[slug]/page.tsx | 200, production HTML |
| /blog/google-business-profile-setup-optimization/ | app/blog/[slug]/page.tsx | 200, production HTML |
| /blog/google-ads-vs-meta-ads-local-businesses/ | app/blog/[slug]/page.tsx | 200, production HTML |
| /blog/wordpress-vs-custom-website-small-businesses/ | app/blog/[slug]/page.tsx | 200, production HTML |
| Unknown path | app/not-found.tsx | 404 with forwarded HTTPS |
| /portfolio/[slug]/ | app/portfolio/[slug]/page.tsx | No verified records to render |

All 22 HTTP 200 pages passed the existing unique metadata, canonical, H1, social tag and JSON-LD parse checks. The baseline crawler did not measure viewport layouts, browser errors, score Lighthouse, or validate schema eligibility. Default dev port 3100 was occupied. No Lighthouse CLI or Git metadata was present.

| Priority | URL | Issue and effect | Planned fix |
| --- | --- | --- | --- |
| High | Unknown URLs on local builds | Forwarded HTTP rules can send local 404 requests to production, making local checks unreliable | Scope the redirect to the production hostname |
| High | Sitewide | Per-link analytics coverage is uneven and raw link destinations are passed through to GTM | Track intended contact and CTA actions without destination values |
| High | Service and draft blog routes | Short body copy and repeated service sections limit page differentiation | Add service-specific guidance and expand drafts |
| Medium | Sitewide | Shared social image and inconsistent metadata lengths | Audit lengths and verify social images |
| Medium | Sitewide | Navigation and sticky controls need browser and keyboard verification | Run viewport checks and test menu states |
| Medium | /contact/ | CRM delivery requires the owner-configured webhook | Verify the WhatsApp fallback and keep delivery status honest |
| Low | /portfolio/ | No verified case studies supplied | Keep consultation empty state and noindex |
