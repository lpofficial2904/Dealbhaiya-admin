# DealBhaiya administration

## Managing public website content

- **Listings → Add / Edit property:** manage description, pricing, location, project/developer name, RERA number, possession, photos, brochure PDF, floor plans, facilities and nearby places.
- **Property page content & visibility** inside that form: manage custom highlights, additional detail rows, milestones, approval text, developer profile and admin verification. Switch individual sections on or off for that listing. Empty custom highlights/milestones use the saved property facts instead.
- **Content → Property Pages:** manage default card headings and global visibility. A globally hidden section stays hidden even if enabled for an individual property.
- Existing Content sections manage brand/contact, homepage copy and visibility, banners, services, localities, FAQs, navigation, footer, pages, SEO and property options. Existing listing controls manage publication and featured placement.

Save the property or Content form to publish changes. Open public pages refresh property and site data every 30 seconds and on window focus. Owner submissions cannot overwrite admin-only property page content or developer verification. A listed RERA number alone does not mark a developer as verified.

The dashboard displays the active storage mode. **MongoDB connected** means saves are confirmed in MongoDB; **Local storage is active** means Atlas is not being used. In `backend`, run `npm.cmd run db:check` to verify the configured Atlas connection and `npm.cmd run dev` to start MongoDB mode. That mode refuses to start without a connection. `npm.cmd run dev:local` explicitly runs an offline preview instead.

MongoDB records currently live in the configured database's `marketplace_state` collection, document `_id: "marketplace"`; listings are under `data.properties`. On the first successful connection, an empty database imports the local store from `DATA_DIR`. Existing MongoDB data is never replaced by a local backup. Uploaded images and brochure files stay in `DATA_DIR/uploads`; MongoDB stores their references.

This is an independent Next.js app. All administration UI, routes, components, property forms, styles and session state live here. It has its own package.json, node_modules, configuration and build output; there are no imports from frontend or backend source files.

## Run

From admin:

    npm.cmd install
    npm.cmd run dev

Open http://localhost:5174. The root redirects to /admin. API_ORIGIN defaults to https://api.dealbhaiya.com. A local backend is optional; set API_ORIGIN=http://127.0.0.1:5003 to use one. The public frontend does not need to be running to manage content.

    npm.cmd run build
    npm.cmd start
    npm.cmd test
    npm.cmd run format:check

## Configuration

admin/.env contains API_ORIGIN and WEBSITE_URL. API_ORIGIN is used only by the Next server. WEBSITE_URL provides links to public property pages and accounts.

Administrator credentials are in backend/.env as ADMIN_USERNAME and ADMIN_PASSWORD. The existing configured login was preserved during separation. Restart the backend after changing credentials. Login, authorization and storage are API responsibilities and live in backend; passwords are never part of this app's source or browser bundle.

## Structure

    app/          Dashboard entry, runtime endpoint and metadata
    components/   AdminPortal, dashboard sections and reusable controls
    context/      Admin-only session and site state
    hooks/        Admin context and data loading
    lib/          HTTP calls, navigation, currency and property GPS helpers
    proxy.js      API and upload forwarding
    styles/       Tailwind import and theme tokens
    public/       Admin logo
    scripts/      This application's development startup
    tests/        Independent app integration tests

The dashboard manages listings, users, enquiries, media and website content/SEO. API routes, CMS defaults, credentials, validation and storage are in backend. Public website pages and public styles are in frontend. Updates are shared through the API without rebuilding either UI.

Pages, layouts, components and context providers use .js files, including JSX markup compiled by Next.js. The App Router renders route pages on the server; interactive dashboard screens and the session provider use explicit client boundaries.

All admin styling uses Tailwind CSS 4 utility classes in its JavaScript components. styles/tailwind.css contains only Tailwind configuration and brand tokens. lib/cn.js merges conditional utilities without keeping separate component CSS files.

Dashboard sections share `app/admin/page.js` through a rewrite in `next.config.mjs`. API and uploaded-file requests pass through `proxy.js`; no catch-all API/upload route folders are needed.

## Live API and direct page refresh

The Admin application stays at its configured local or deployed origin; only the backend is live at https://api.dealbhaiya.com. Configure API_ORIGIN in .env and restart Admin after changing it.

Run this project with npm run build and npm start on a Next.js-capable Node host. Forward all /admin and /admin/* requests to this app (port 5174), not a static directory. next.config.mjs maps dashboard section URLs to the shared Admin page, so direct opens and refreshes work.

Backend ADMIN_URL/ADMIN_CORS_ORIGINS must contain the actual Admin origins. Website origins belong in FRONTEND_URL/CORS_ORIGINS. Credentialed CORS uses explicit origins and supports OPTIONS preflight. Do not use a wildcard for authenticated requests.
