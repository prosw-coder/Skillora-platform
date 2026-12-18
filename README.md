# SKILLORA

Bilingual learning platform for independent instructors, academies, companies, and learners.

## Initial foundation
- Arabic and English interface with RTL/LTR switching
- Responsive landing page and course discovery preview
- Cloudflare Workers static asset delivery
- Planned backend: Workers, D1, R2, and Stream

## Development
This is the initial UI foundation. Authentication, course authoring, payments, video delivery, certificates, and admin workflows will be added in subsequent stages.

## Deploy
Configure a Cloudflare Worker with the included `wrangler.toml` and deploy with Wrangler after creating the required Cloudflare resources.
