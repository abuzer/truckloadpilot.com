# TruckLoad Pilot — Phase 1

Laravel 12, Inertia v2, React 19, TypeScript, Tailwind v4 and mandatory Inertia SSR. The `Interstate` visual system is implemented from `docs/DESIGN_GUIDELINES.md` and the HTML references in `design/`. Overpass and Overpass Mono are self-hosted WOFF2 variable fonts; licenses are in `public/fonts/`.

## Local setup

Requires PHP 8.3+, Composer, Node 22+ and MySQL 8. Dependencies are locked for PHP 8.3 compatibility.

```sh
composer install
npm ci
cp .env.example .env
php artisan key:generate
```

Create a MySQL database named `truckloadpilot.com` and configure the following in your private `.env`:

```dotenv
APP_NAME="TruckLoad Pilot"
APP_URL=http://truckloadpilot.com.test
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=truckloadpilot.com
DB_USERNAME=root
DB_PASSWORD=
QUEUE_CONNECTION=database
MAIL_MAILER=log
```

The supplied local database has already been created, migrated and seeded. Its password stays in the ignored `.env`. For a fresh installation:

```sh
php artisan migrate --seed
npm run build && php artisan inertia:start-ssr
```

Keep the SSR process running. In separate terminals, start PHP and the notification worker:

```sh
php artisan serve --host=127.0.0.1 --port=8097
php artisan queue:work --tries=3
```

Open http://127.0.0.1:8097, or use the Herd hostname above. `npm run dev` starts Vite for development; a built SSR bundle and its process are still required. Rebuild and restart SSR after changing page components.

## Published pages and content

- `/` — homepage, hero load request, callback form, comparison, visible FAQs, weekly plan and fee calculator.
- `/reefer-dispatch` — service template and seeded reefer content.
- `/loads/dallas-tx` — market template with Dallas highways, freight and lane examples.
- `/blog/minimum-rate-per-mile` — article, worked example and HowTo schema.
- `/contact` — contact methods and callback form.
- `/sitemap.xml`, `/robots.txt`, `/llms.txt` — discovery endpoints.

Models: `Service`, `Market`, `Lane`, `Post`, polymorphic `Faq`, `Lead`, and `Setting`. Service and market body data, article sections, examples and homepage content are JSON blocks in the database. Seed files are in `database/content/`. Seeders preserve existing records; editing a seed JSON file does not overwrite an existing database record. Use Eloquent or the database to edit published content. An admin UI is deferred.

Settings include `phone`, `phone_uri` (E.164), `whatsapp` (digits only), `email`, `commission_rate`, `hours`, `opening_hours`, `office_hours`, `google_verification`, and `bing_verification`. Seed defaults use the reference's placeholder phone, dispatch email and 8% fee. Set real contact details before launch. Initial seed values can also come from `DISPATCH_PHONE`, `DISPATCH_PHONE_URI`, `DISPATCH_WHATSAPP`, and `DISPATCH_EMAIL`.

```php
// Example in php artisan tinker:
App\Models\Setting::where('key', 'commission_rate')->update(['value' => '8']);
```

Only reefer, Dallas and one guide are published. Other equipment/market/lane references direct readers to a dispatch enquiry until their unique content is published. No invented market copy is seeded. Lane models, a basic SSR lane route and sitemap support are ready for real records. The weekly plan and worked financial numbers are illustrative, not live load availability or a promise of HOS compliance for an individual driver. Final timing needs the driver's actual log and appointments.

`/app` and `/dispatch` are auth-protected stubs. Fortify is installed with its public routes disabled, and users have a `role` field (`driver` by default; future roles: `admin`, `dispatcher`). Dashboards, registration and portal access are Phase 2.

## Leads and notifications

Hero, callback and contact forms post to `/leads` with CSRF protection. Leads retain the source path, first/current UTM attribution from the browser session, equipment and contact preference. A hidden honeypot silently ignores bots; the route allows five submissions per IP per minute. Validation errors stay next to fields, and success offers a Call now link.

A queued `NewDispatchLead` email goes to the address in settings. Local `MAIL_MAILER=log` writes it to `storage/logs/laravel.log` when a worker runs. For real delivery, configure the SMTP mailer, sender and credentials, run the worker, and verify delivery. Failed mail jobs can be inspected with `php artisan queue:failed` and retried with `php artisan queue:retry`. Slack/SMS webhooks are not configured in this phase.

Calls, SMS, WhatsApp clicks and successful forms emit GA4 and Plausible events when their tracking clients are installed by the deployment. No analytics account ID is supplied or hard-coded.

## Verification

```sh
npm run build
# Separate terminal, using the just-built bundle:
php artisan inertia:start-ssr
# Then:
php artisan test
scripts/check-ssr.sh http://127.0.0.1:8097
```

Pest uses a separate in-memory SQLite database. The SSR tests make real requests to the running Node renderer and parse DOM elements from the returned HTML. They assert a single H1, body copy, metadata and schema for all five public pages, plus settings propagation, discovery endpoints, auth stubs, redirects and safe JSON-LD encoding. Lead tests cover storage, notification routing, validation, honeypot and throttling. The curl script independently checks the five HTTP routes. SSR tests intentionally fail when Node is not running. The application returns 503 if rendering is unavailable rather than serving an empty marketing shell.

WeekPlan and FeeCalculator ship as separate chunks and load near the viewport. Their initial markup is fully rendered on the server. No additional UI library is used. Desktop and 390px mobile layouts have been inspected in the browser. Production Core Web Vitals require measurement on the deployed host; no Lighthouse score is claimed.

## Deployment

1. Point Nginx/Apache's document root to `public/`. Use PHP 8.3+, HTTPS and Node 22+.
2. Configure `APP_ENV=production`, `APP_DEBUG=false`, `APP_URL=https://truckloadpilot.com`, production database credentials, SMTP, and secure session cookies in `.env`.
3. Install with `composer install --no-dev --optimize-autoloader` and `npm ci && npm run build` in the build stage. Deploy both `public/build` and `bootstrap/ssr`.
4. Run `php artisan migrate --force` and seed initial content only on the first deployment. Set the real phone, WhatsApp and email settings. Set search verification tokens when available.
5. Run `php artisan optimize`. Make `storage/` and `bootstrap/cache/` writable by the PHP user.
6. Supervise `php artisan inertia:start-ssr` and `php artisan queue:work --tries=3` with Forge, Supervisor or systemd. Bind SSR to localhost and keep port 13716 private. Restart SSR on every deployment (`php artisan inertia:stop-ssr`; let the process manager restart it), and run `php artisan queue:restart`.
7. Confirm `php artisan inertia:check-ssr`, run the curl check against the HTTPS host, and verify SMTP delivery before directing traffic to forms. Submit `/sitemap.xml` to search engines.

Example Supervisor SSR program (adjust path/user):

```ini
[program:truckloadpilot-ssr]
command=/usr/bin/php /var/www/truckloadpilot/artisan inertia:start-ssr
directory=/var/www/truckloadpilot
user=www-data
autostart=true
autorestart=true
redirect_stderr=true
stdout_logfile=/var/log/truckloadpilot-ssr.log
```

Before launch: replace placeholder contact details, configure SMTP and analytics, publish any additional service/market/lane/guide content desired, add approved company/privacy content, and measure production CWV. No Phase 2 dashboards have been built.

## Updating an installation with missing settings

A data repair migration fills missing setting keys without overwriting configured values. Runtime settings also fall back to `config/site.php`; a missing `phone_uri` or WhatsApp number is derived from the configured display phone. Home and contact content can render from the bundled seed content before their database rows exist.

After deploying the updated code, run:

```sh
php artisan optimize:clear
php artisan migrate --force
php artisan config:cache
```

If service, market and post content was never seeded, also run `php artisan db:seed --force`. The seeder preserves existing records and configured settings.

## Dedicated SSR port

TruckLoad Pilot defaults to port **13716**, so it can coexist with other Inertia apps using 13714. The Node renderer reads `INERTIA_SSR_PORT`; Laravel reads `INERTIA_SSR_URL` (or constructs it from the port). These must point to the same listener. If customizing the port, set it in both `.env` and the Supervisor program's `environment` field, since cached Laravel configuration does not load `.env` into child processes.

```dotenv
INERTIA_SSR_PORT=13716
INERTIA_SSR_URL=http://127.0.0.1:13716
```

For Supervisor, include `INERTIA_SSR_PORT="13716"` alongside `PATH` in its `environment` setting. Rebuild with `npm run build`, clear/rebuild Laravel configuration, and restart `truckloadpilot-ssr` after changing ports. Check port ownership with `ss -ltnp 'sport = :13716'` before starting it. Do not stop a listener belonging to another application.

## Production deployment workflow

GitHub Actions serializes deployments, stashes tracked server edits, pulls with `--ff-only`, installs locked npm packages with `npm ci`, builds, migrates and refreshes Laravel caches. It restarts only the existing `truckloadpilot-ssr` Supervisor program. The workflow preserves its working configuration and does not install service managers or stop other SSR apps. Production uses port **13716** in both Laravel's `.env` and Supervisor's `INERTIA_SSR_PORT` environment.

The deployment fails if the Supervisor restart, renderer health check or any public SSR route fails. A separate runner step verifies all five public pages twice after the SSH session closes. Review saved server edits with `git stash list` on the server.

The favicon uses the green TLP highway-sign mark, provided as SVG, a multi-size ICO and PNGs for browsers and Apple bookmarks. Explicit versioned icon links refresh the previous browser icon cache.
