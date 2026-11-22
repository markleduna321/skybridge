# SkyBridge Business Solutions

Next.js App Router rebuild for the SkyBridge website. The current implementation is a review
preview: content is marked for client verification, booking and form submissions are disabled,
and indexing is off by default.

## Development

Requirements: Node.js 20 or newer and npm.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Checks

```bash
npm run typecheck
npm run lint
npm test
npm run test:e2e
npm run build
```

For the browser suite, install Playwright's Chromium once with
`npx playwright install chromium`.

## Review and launch controls

Copy `.env.example` to `.env.local` for local preview configuration. Never put API keys or
credentials in source control.

- `NEXT_PUBLIC_SITE_URL` sets the canonical site origin.
- `ALLOW_INDEXING` defaults to `false`; enable only after content, legal pages, and launch checks
  have been approved.
- `LEGAL_DRAFT_PREVIEW=true` exposes non-production legal drafts for review. Do not set it on
  production.
- `LEGAL_PAGES_APPROVED=true` enables approved legal routes and adds them to the sitemap.

Booking and inquiry submissions intentionally have no backend yet. Careers shows an empty state
until confirmed vacancies and the TimeSync API are available. See
[`docs/LAUNCH_CHECKLIST.md`](./docs/LAUNCH_CHECKLIST.md) for deferred decisions and deployment
requirements.

## Hosting

The application targets Hostinger Node.js Web Apps with Node.js 20 or newer. Confirm the
account's plan, available app slot, build settings, domains, and environment variables in hPanel
before deployment. The app expects the standard Next.js `build` script and server output.
