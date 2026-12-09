# SkyBridge Business Solutions

Next.js App Router rebuild for the SkyBridge website. The UI is complete; booking falls back to
regional contacts until a calendar URL is configured, the inquiry form hands off to the visitor's
email app, and indexing is off by default. See
[`docs/NEEDS_ATTENTION.md`](./docs/NEEDS_ATTENTION.md) for integrations, data, and copy awaiting
review.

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
`npx playwright install chromium`. The suite starts a dev server on port 3100; if a dev server is
already running for this project (Next.js allows only one), reuse it with
`$env:PLAYWRIGHT_PORT=3000; npm run test:e2e`.

## Review and launch controls

Copy `.env.example` to `.env.local` for local preview configuration. Never put API keys or
credentials in source control.

- `NEXT_PUBLIC_SITE_URL` sets the canonical site origin.
- `NEXT_PUBLIC_BOOKING_URL` (optional) embeds the shared Google Calendar appointment page in the
  booking modal and on `/contact`.
- `ALLOW_INDEXING` defaults to `false`; enable only after content, legal pages, and launch checks
  have been approved.

The Privacy Policy and Terms of Service (approved by the client on November 28, 2026) are public;
their verbatim copy lives in `src/features/site-content/legal.ts`.

Inquiries currently open the visitor's email app (no backend). Careers shows an empty state
with a CV email link until confirmed vacancies and the TimeSync API are available. See
[`docs/LAUNCH_CHECKLIST.md`](./docs/LAUNCH_CHECKLIST.md) for deployment requirements.

## Hosting

The application targets Hostinger Node.js Web Apps. In hPanel, use the Next.js preset,
the Node.js runtime (22.x), and `npm run build` as the build command. This script uses Webpack for
[Hostinger compatibility](https://www.hostinger.com/support/how-to-fix-next-js-16-turbopack-build-errors-on-hostinger/).
Do not override it with bare `next build`, which uses Turbopack. Local `npm run dev` still uses
Turbopack. Verify the deployed preview before pointing the live domain at it.
