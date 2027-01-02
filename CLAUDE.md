# carsuae.net — project notes for Claude

Arabic (RTL) used-car marketplace for the UAE, dubizzle-style: sellers post
listings for free, buyers browse and contact them. The brand name is **CarsUAE** (it replaced
the earlier name "مِرْآب" on 2026-10-10); the public domain is **carsuae.net**.

**Talk to the owner in Arabic.** He is not a developer: give plain,
step-by-step instructions, and do the technical work yourself wherever the
connected tools allow it.

## Stack

| Piece | Where |
|---|---|
| Frontend | React 18 + Vite + Tailwind 3, single page app |
| Hosting | **Cloudflare Workers** `carsuae` (account Alkhoori34@gmail.com, since 2026-10-27; Workers Builds deploys every push to `main`: `npm run build` + `npx wrangler deploy`, config `wrangler.jsonc`, entry `worker/index.js`, test URL carsuae.alkhoori34.workers.dev). The old Vercel project `car-market-uae-v2` still builds but Vercel's free plan paused it on 2026-10-27 |
| Backend | Supabase project ref `bfdyxoycbwlibzcovxef` (auth, Postgres, Storage) |
| Domain / DNS | Registered at Namecheap; DNS on Cloudflare (nameservers lana/pedro.ns.cloudflare.com, zone carsuae.net). `carsuae.net` and `www` are Worker custom domains; Zoho MX/SPF/DKIM/DMARC, Resend (`resend._domainkey`, CNAMEs `send`, `rsend`) and Google verification TXT copied over |
| Transactional email | Resend (SMTP wired into Supabase Auth) |
| Mailbox | Zoho Mail, `carsuae@carsuae.net` (MX/SPF/DKIM/DMARC set in Namecheap) |

The old Vercel project `car-market-uae` (without `-v2`) is not the live site.

## Code layout

Almost everything lives in `src/App.jsx` (one large component plus small
helpers at the bottom: `ListingCard`, `ChipRow`, `Chip`, `ComboBox`, `Field`,
`Spec`). Styles are in `src/index.css`.

- **Design:** light and plain (since 2026-10-10, at the owner's request):
  white background, dark text, one blue accent (`--cm-accent`) for actions
  and links, no gradients or glows. Keep pages simple: home is search, a
  "sell your car" banner and the newest cars; on the browse page every filter
  (make, emirate, budget, body, year, km, specs, negotiable) sits in one
  folded "الفلاتر" panel, not as chips on the page.
- **Styling rule:** colours are CSS variables and named classes (`cm-card`,
  `cm-btn-primary`, `cm-price`, `cm-tag-*`, `cm-badge-*` …) in `index.css`.
  Use standard Tailwind utilities only for layout/spacing. Do not use Tailwind
  arbitrary-value brackets like `bg-[#0A0E17]`.
- **Routing / SEO:** real paths, defined once in `src/seo-data.js` (slugs for
  every make and city, `parsePath`, `paths`, page copy) and shared by the app
  and the server:
  `/used-cars`, `/used-cars/<make>`, `/used-cars/in/<city>`,
  `/used-cars/under/<max>`, `/used-cars/<make>/<model>` (model slug from
  `modelSlug`, Arabic allowed), `/dealer/<slug>`, `/car/<id>`. The browse page's URL follows its
  make/city/budget filters. Old `/#/car/<id>` links are rewritten on load.
  `vercel.json` sends those paths to `api/page.js`, which returns the built
  `index.html` with real `<title>`/meta/canonical/OG tags, JSON-LD and the
  page content in `#root` (React then takes over). `api/sitemap.js` serves
  `/sitemap.xml`; `public/robots.txt` points to it. Pages are edge-cached for
  5 minutes. A new make added to `MODELS` also needs a slug in `seo-data.js`.
  The home page `/` is sent to `api/page.js` by `middleware.js` (static
  index.html would otherwise win over rewrites). Category pages paginate with
  `?page=N` (48 per page); car pages list up to 6 other cars of the same make.
  Preview deployments are behind Vercel login, so server pages there render
  the login page as the shell — check SEO output on production.
  Icons and the default share image (`og-image.png`) live in `public/`.
- **Data:** `MODELS` holds ~135 makes with their models (Arabic names).
  `CITIES` = the seven emirates plus العين. Currency is د.إ, numbers formatted
  with `ar-AE`.
- Photos go to the Storage bucket `car-images` under `<user_id>/…`; the row
  keeps `image` (first photo) and `images` (all, up to 8).
- A browser-side MobileNet check rejects photos with no vehicle in them.
- Email sign-up sends a confirmation link (via Resend, sender "Cars UAE")
  that returns to `window.location.origin`; the dialog then shows a "check your
  inbox" screen with a resend button. Supabase Site URL is
  `https://carsuae.net`, with `carsuae.net/**` and the vercel.app domain in
  the redirect allow list. Verified working end to end on 2026-10-10.
  The Arabic email body lives in `email-templates/confirm-signup.html` and is
  pasted by hand into Supabase → Auth → Email Templates (subject
  "أكّد بريدك الإلكتروني | CarsUAE"); keep the two in sync.
- **Listing life cycle:** `sold` (owner or admin presses "تم البيع") and
  `expires_at` (30 days, `LISTING_DAYS`; renew button shows in the last 7
  days). Sold/expired rows stay in the table but are hidden from the app,
  server pages and sitemap (`isLive` in the app, `queryListings({ live })` on
  the server); a sold car's own page still opens with "تم بيع هذه السيارة".
  **Duplicates** (since 2026-10-28): a hidden duplicate gets `duplicate = true`
  plus `expires_at = now()`; the admin panel shows it under the «مكرر» tab
  (not «منتهية»). The «منتهية» and «مكرر» tabs have «احذف الكل»
  (`deleteListingsBulk`; photos still used by another listing are kept).
  The Supabase connector refuses DELETE statements, so bulk deletes go
  through that button.
- **Admin:** users listed in `public.admins` (owner only) get "لوحة الإدارة"
  in the account menu: search all listings, sold/renew/delete, reports
  (dismiss resets `reports_count`), dealers, and visitor stats.
- **Views & visitors:** the app calls RPC `track_visit(path, source,
  listing_id)` once per page per tab (admins skipped via localStorage
  `cm_admin`); it inserts into `visits` and bumps `listings.views`.
  Since 2026-12-08 a visit counts only after the page has been visible for
  3 s (FB/IG apps preload post links in hidden webviews), and `track_visit`
  drops the same path+source within 30 s. Visits before that date are
  inflated (Facebook about 2x). Admin
  numbers come from RPC `visit_stats(days)`.
- **Seller phone is hidden behind «إظهار الرقم»** (owner, 2026-11-25; before
  that it was shown openly): no sign-in needed. The car window shows a masked
  teaser (`maskPhone`, e.g. «050 XXX XXXX»); tapping reveals the tel: link and
  records `show_number`. The WhatsApp/«اتصال» bar is unchanged. Since then
  `contact_stats` counts show_number in every total and skips `source =
  'selftest'` rows.
- **Contact clicks (since 2026-10-28):** the listing's WhatsApp and call
  buttons call RPC `track_contact(listing, kind, source)` once per
  listing/kind per tab (`trackContact` in App.jsx; admins and bots skipped).
  Rows go to `contacts` (with the listing's `dealer_id`); the admin box
  «التواصل مع البايعين» reads RPC `contact_stats(days)` (totals, per broker,
  top cars). This is the number to show brokers/dealers (e.g. VIP CAR MOTORS).
  SQL in `listings-contacts.sql`.
  Since 2026-11-21 the app sends clicks with `navigator.sendBeacon` to the
  worker route `POST /api/contact` (same origin), which calls the RPC: the old
  direct supabase-js call was cancelled when wa.me / tel: left the page (862
  car-page views in 30 days, 1 click recorded). The seller number in the car
  window is a tel: link (call) and copying it counts as `show_number`.
- **Dealers (brokers):** `dealers` table, `listings.dealer_id`; verified
  dealers get a "وسيط معتمد" badge and a `/dealer/<slug>` page. Imported
  broker ads keep the car owner's phone number.
  A dealer can be linked to a site account (`dealers.user_id`, set by SQL on
  the owner's request, e.g. souq-7r): that user's new listings get the
  `dealer_id` and dealer name automatically (`myDealer` in App.jsx), and the
  trigger `listings_check_dealer` blocks anyone else from using a dealer_id
  (`listings-dealer-accounts.sql`).
- **VIN check (فحص رقم الشاصي)** at `/vin-check` (view `vin`, `VinCheck` in
  App.jsx; in the header "القائمة" menu and a button on each listing). `api/vin.js`
  calls the free NHTSA vPIC decoder and recalls API (no key); `src/vin.js`
  reads country/maker/year from the VIN itself. NHTSA only covers North
  American-market cars but also decodes some GCC VINs (a GCC Land Cruiser VX-R
  decodes), so the page gives no GCC/imported verdict, only how to confirm.
  Recalls are shown only for VINs with a valid check digit. `?vin=` prefills.
- **Articles (المقالات)** at `/blog` and `/blog/<slug>` (view `blog`, `Blog`
  in App.jsx; reached from the header "القائمة" menu and the footer, not the
  home page — the owner wants home kept to search, sell banner and cars).
  Content lives in `src/articles.js` as block lists, rendered by both React and
  `api/page.js` (Article JSON-LD) and listed in the sitemap. To publish a new
  article, add an entry at the top of `ARTICLES` with an English slug; keep
  facts checked against sources and avoid fees/prices that change often.
- **News (آخر الأخبار, since 2026-11-14)** at `/news` and `/news/<slug>`
  (view `news`, `News` in App.jsx; header «القائمة» menu and footer). Rows
  come from `public.news` (published rows are public), written daily by the
  scheduled task «CarsUAE آخر الأخبار». The body is light markdown turned
  into article blocks by `newsBlocks()` in `src/news.js`, shared by React and
  `api/page.js` (NewsArticle JSON-LD). Arabic only: `/en/news` is noindex and
  the sitemap lists only the Arabic news URLs.
- **Info pages** `/sell`, `/faq`, `/safety`, `/dealers`, `/about`, `/contact`,
  `/terms`, `/privacy` (slugs in `INFO_SLUGS` in seo-data.js, content in
  `src/legal.js`, view `info`; same block format as articles plus a `faq`
  block that also emits FAQPage JSON-LD; CTA href `#sell` opens the sell
  form). Footer order is `FOOTER_PAGES`; the sign-in dialog links terms and
  privacy. `/dealers` is the page to send brokers in outreach messages. The privacy page lists what the site collects
  and which services it uses: update it when that changes.
- **Speed:** since the move to Cloudflare (2026-10-27) `src/img.js` turns
  Supabase public-storage photo URLs into `/img/<path>?w=384|640|1080`. The
  worker resizes them with Cloudflare Image Transformations (enabled on the
  carsuae.net zone; free 5,000 unique transformations/month, then it falls
  back to the original file; paid is $0.50 per 1,000), WebP when accepted,
  and keeps them in the edge cache for a year. Supabase Storage itself is slow
  from the UAE (1–4 s per photo). vercel.json has a plain `/img` rewrite for
  the old host. The car modal preloads all photos of the open car. `worker/index.js` mirrors
  vercel.json/middleware.js routing (keep `run_worker_first` in
  wrangler.jsonc in sync when adding server-rendered paths) and caches pages
  that send `s-maxage` in Cloudflare's cache. Server pages embed their rows as `window.__SEED__` (home:
  `listings`, car page: `car`, without the phone column) so the app draws
  cards at once; full rows arrive from Supabase after. The home shows
  skeleton cards while loading; fonts load non-blocking from index.html;
  `html { overflow-y: scroll }` stops RTL sideways jumps. Measured on
  PageSpeed Insights before this work (2026-10-21): mobile 66, desktop 72.
  **Speed work 2026-10-30** (owner: visitors complained the site is slow):
  the worker's `cached()` now serves stale copies at once and refreshes in
  the background (s-maxage fresh, kept ≥1 day), drops utm_*/fbclid from the
  cache key, and puts the build id (`index-<hash>.js`) in the key so a deploy
  never serves pages pointing at deleted scripts. The app loads cars from
  `/api/listings` (api/listings.js: live rows without description/phone,
  paged past Supabase's 1,000-row cap, edge-cached 60 s) instead of selecting
  every column of every listing from Supabase (~2 MB) on each visit and every
  minute; signed-in sellers' own rows load in full (`loadMine`), and after a
  user's own change the list is read directly. The browse grid draws 36 cards
  at a time (it drew all 1,000+, ~28k DOM nodes). Importer is lazy-loaded.
  Measured on carsuae.net after: TTFB ~150 ms, DOMContentLoaded ~0.4 s
  (before: TTFB 0.5–1.8 s, first paint ~6 s on the owner's PC).
- **English version (since 2026-10-24):** every page also exists under `/en`
  (`/en`, `/en/used-cars/toyota`, `/en/car/<id>` …). `middleware.js` sends
  `/en/*` to `api/page.js` with `lang=en`, which renders English titles,
  meta, body and `hreflang` ar/en/x-default links (helpers `T`, `tr`, `P`
  over AsyncLocalStorage; `translateHtml` covers short leftover text). The
  sitemap lists both copies. Articles and info pages take their English text
  from `src/content-en.js` (`INFO_PAGES_EN`, `ARTICLES_EN`; `infoPageIn`,
  `articleIn` pick the language; in the browser `INFO_PAGES`/`ARTICLES`
  are already in the page's language): a new article or info page needs its
  English entry there too. In the
  browser `src/i18n.js` turns on English when the path starts with `/en`:
  LTR, in-place translation of interface text (dictionary + patterns;
  seller descriptions stay as written; anything inside `[data-no-i18n]` is
  skipped) and `/en` prefixing of internal links and history. The header
  button «EN / عربي» switches language. New interface text needs an entry in
  the `UI` dictionary of `src/i18n.js`; new Arabic model names in `MODELS`.
- **Featured (مميز, since 2026-10-24):** `listings.featured_until`; while it
  is in the future the card gets a «⭐ مميز» tag and gold outline and the car
  is listed first (home and the "newest" sort). Admin panel button
  «⭐ تمييز 7 أيام» / «إلغاء التمييز» (`FEATURE_DAYS`); the trigger
  `listings_check_featured` stops non-admins from setting it
  (`listings-featured.sql`).
- **Paid featuring (تمييز بالدفع, built 2026-11-17, still in test):** owner's
  prices: 20 AED for 14 days, 30 AED for 30 days (`FEATURE_PLANS` in App.jsx =
  `PLANS` in `supabase/functions/feature-pay`). The «⭐ ميّز الإعلان» button on
  a car (owner of the listing or admin) or the link `/car/<id>?feature=1`
  opens the plan dialog; the edge function `feature-pay` creates a Ziina
  payment intent (docs.ziina.com) and redirects to Ziina's page; Ziina returns
  to `/car/<id>?paid=<intent id>`, the app calls `confirm`, and the function
  re-reads the intent from Ziina and runs `apply_feature_payment()` (once
  only; adds the days after any remaining featured time and keeps the listing
  from expiring earlier). Table `feature_payments` (service role only, SQL in
  `listings-feature-payments.sql`). Secrets on Supabase: `ZIINA_API_KEY`
  (from ziina.com/business/connect, shown once), `ZIINA_LIVE=true` for real
  money (otherwise Ziina test mode, and only admins can start a payment),
  optional `ZIINA_WEBHOOK_SECRET`. To launch: set `ZIINA_LIVE`, set
  `FEATURE_PAY_PUBLIC = true` in App.jsx, register the webhook
  (`POST /webhook` with the function URL) and add Ziina to the privacy page.
  The owner's Ziina business account is under his cleaning business (901).
- **Android app on Google Play (TWA, since 2026-12-09, owner's choice):**
  package `net.carsuae.app`, built with Bubblewrap from `site.webmanifest`
  (start_url `/?s=app`, so app visits show as source `app`). `public/sw.js`
  is a minimal service worker (offline page only, no caching of pages/API).
  `/.well-known/assetlinks.json` is served by the worker (`ASSET_LINKS` in
  worker/index.js, listed in `run_worker_first`); after the first upload,
  add Play Console's «App signing key» SHA-256 there too, or the app shows a
  URL bar. The upload keystore is NOT in the repo (owner keeps it).
- **Instagram link-in-bio page `/ig` (since 2026-12-13, owner's push for more
  visits):** `api/ig.js`, standalone HTML (no React), noindex, cached 60 s:
  the last 40 live cars with `social_posted_at`, newest first, each linking to
  `/car/<id>?s=ig_bio` (source `ig_bio`). The Instagram bio should link to
  `carsuae.net/ig`. Facebook reels also get a first comment with the car link
  (`?utm_source=facebook&utm_medium=comment`), because reel captions can't be tapped.
- WhatsApp button on every listing (`waNumber` normalises UAE numbers).
- Phone OTP is wired to Supabase phone auth (Twilio) but switched off with
  `REQUIRE_PHONE_VERIFICATION = false` until the Twilio compliance profile is
  approved.

## Database (public schema)

- `listings` — id, seller_id, make, model, body_type, year, price, mileage,
  city, fuel, trans, condition, description, phone, seller_name, image,
  images, created_at, reports_count, specs, steering, phone_verified,
  negotiable, previous_price, sold, sold_at, expires_at, views, dealer_id,
  social_posted_at, featured_until, duplicate
- `dealers` — id, slug (lowercase letters/digits/hyphens), name, instagram, phone, city, verified, user_id
- `visits` — id, path, source, listing_id, created_at (admins read only)
- `contacts` — id, listing_id, dealer_id, kind (whatsapp/call/show_number), source, created_at (admins read only)
- `admins` — user_id
- `favorites` — user_id, listing_id, created_at
- `reports` — id, listing_id, reporter_id, reason, created_at. Three reports
  hide a listing (`REPORT_THRESHOLD`).

RLS: anyone reads listings and dealers; only the owner (`seller_id =
auth.uid()`) inserts, updates or deletes, plus admins (`public.is_admin()`)
who can update/delete any listing, read/delete reports, manage dealers.
The Supabase connector cancels statements containing `drop`, so write
migrations with plain `create` / `alter ... add` and run them via SQL. Run schema changes as Supabase migrations and keep a copy
of the SQL in the repo root (see `listings-*.sql`).

- **Missing model or year (owner rule 2026-11-03):** broker ads with no
  model year or no model name are still published, with `year` null and/or
  `model` '' (the admin importer refuses blanks, so publish with a
  placeholder and clear it with SQL). Build car names with `carTitle()` from
  `src/seo-data.js`, which skips missing parts, never `${make} ${model} ${year}`.

## Working here

- There is no local `npm install` in the cloud session (the npm registry is
  blocked). Syntax-check with the preinstalled esbuild (bundle
  `worker/index.js` and run it in node with a fake ASSETS to test routes),
  then check the Cloudflare build (dashboard → Workers & Pages → carsuae →
  Deployments, in the owner's Chrome).
- Push straight to `main`; Cloudflare deploys it within about a minute. For
  visible changes, push a branch first and show the owner the preview.
- The repo is **public**: never commit keys, OAuth secrets or `.env.local`.

## Importing an ad the owner forwards from WhatsApp (plan A, since 2026-10-11)

The owner forwards a seller's/broker's photos and specs into the chat. Claude:
1. Reads the specs (make, model, year, price, km, city, specs, phone of the
   car's owner — not the broker's) and asks only for what is missing.
2. Saves the photos as `public/l/<make>-<model>-<year>-<n>.jpg` (resize to
   ~1600px wide, JPEG), commits and pushes to `main`.
3. Inserts the row in `listings` via Supabase SQL with `image`/`images` set to
   `https://carsuae.net/l/<file>`, `seller_id` = the owner's user id, and
   `dealer_id` when it came from a known broker; `expires_at` = now + 30 days.
4. Schedules the Instagram/Facebook/TikTok post through the Metricool
   connector, linking to `https://carsuae.net/car/<id>`.
Instagram links (done 2026-10-11 for the Patrol ad): WebFetch is blocked, so
read the post in the owner's Chrome (Claude in Chrome), collect the carousel
image URLs, navigate the same tab to `https://carsuae.net/#ig=<urls>` (the IG
CDN allows CORS from carsuae.net, Instagram's own CSP blocks Supabase), then
from carsuae.net upload each image to Storage `car-images/<owner uid>/...`
with the logged-in session token (POST without `x-upsert`, which RLS rejects)
and insert the row via SQL. Default Metricool slot: next day 19:00 Dubai,
brand `carsuaenet` (blogId 7350493), instagram + facebook + tiktok.
Plan B (full automation through the WhatsApp Cloud API on a dedicated number)
waits on Meta Business Verification.

## Instagram importer (admin, since 2026-10-22)

Admin panel → «استيراد من إنستغرام» (also opens on `carsuae.net/#import=…`).
The owner drags the «CarsUAE استيراد» bookmark (source: `BOOKMARKLET_SOURCE`
in `src/importer-parse.js`) to Chrome's bookmarks bar once. On a broker's
Instagram profile the bookmark collects the last N days of posts through
Instagram's web API (`/api/v1/media/<id>/info/`, the owner's own session) and
navigates the same tab to `carsuae.net/#import=<json>`. `src/Importer.jsx`
parses each caption (`parseCaption`, `excludeReason`, `cleanDescription`),
flags sold/buy/plate/rims/no-text posts and cars already on the site
(phone+make+model+year), shows editable rows, and on «انشر» copies photos to
Storage `car-images/<admin uid>/ig-<code>-<n>.jpg` and inserts listings with
the chosen `dealer_id` and the credit line "📢 الإعلان من حساب …". This runs in
the owner's browser, so imports cost no Claude usage; Claude only helps when
asked to check rows.

## Daily broker import + social posts (since 2026-10-22; split 2026-10-25)

Two scheduled tasks (owner's schedule, lighter since 2026-10-25 to save usage):
- "CarsUAE nightly broker import", every day ~10:53 pm Dubai: pulls new ads
  from the approved brokers (rows in `dealers`, plus @smsar2rak and the
  @050k stories for smsar.ajman.1, max 15 posts per broker) through the admin
  Importer in the owner's Chrome. Needs the Chrome window open (not minimized).
- "CarsUAE daily social posts", every day ~10:53 am Dubai: schedules 10 car
  posts on Facebook + TikTok (Instagram max 4, ≥90 min apart) via Metricool
  (blog 7350493). Since 2026-10-26 (owner's choice) they are animated REELS
  made per listing by the reel maker in the owner's Chrome; falls back to
  photo posts if Chrome is not available.
- **Reel maker** `public/tools/reel.html?id=<listing id>` (optional `&title=`):
  draws a 15 s 1080x1920 reel (photos, title/year, spec pills, price card,
  end card) on a canvas and encodes MP4 with WebCodecs + mp4-muxer
  (jsdelivr) in the browser, music `public/media/reel/music.m4a`, fonts
  Tajawal (OFL) in the same folder. With an admin session it uploads to the
  public Storage bucket `reels` (`reels-bucket.sql`; `car-images` only
  accepts images). `window.makeReel()` / `window.__reel` for automation.
  **Cover (owner, 2027-01-02):** the first 1.5 s (`COVER_T`, `drawCover`) is a
  still poster: name, trim, year, photo, up to 6 spec tiles, price; every post
  uses it as its cover (`videoCoverMilliseconds: 500`). Keep it inside the
  middle 3:4 (profile grids crop to it). Claims like «بدون حوادث» only come
  from the seller's text. Reels older than `COVER_SINCE` (make-reels.mjs) are
  made again; the social task posts only reels newer than that.
- **Reels without Chrome (since 2026-10-30):** GitHub Actions workflow
  `.github/workflows/reels.yml` (every 3 h, free for this public repo) runs
  `scripts/make-reels.mjs`: headless Chrome opens the live reel page with
  `&noupload=1`, takes `window.__reelBlob`, ffmpeg adds the music (Chrome on
  Linux can't encode AAC), and the Supabase function `reel-upload`
  (`supabase/functions/reel-upload`, auth = the workflow's GitHub OIDC token,
  no secrets) stores it under `reels/system/` and sets `listings.reel_url` /
  `reel_made_at`. It picks live listings from the last 10 days with ≥3 photos,
  `social_posted_at` and `reel_url` empty. The daily social-posts task only
  reads `reel_url` and no longer uses Chrome. Run results go to
  `public.ops_runs` (task, ok, note) — the health log for scheduled work.
- **Scheduled tasks and Chrome:** scheduled runs execute in the cloud and can't
  reach the owner's Chrome unless the task has «Require this computer» turned
  on in the desktop app (found 2026-10-30: imports stopped within 30 s on
  29–30 Oct). The broker import and new-broker list need it.
**New brokers (owner rule, 2026-10-25):** when a broker is newly added to
`dealers`, import their last 14 days of posts right away (not just the
nightly window), skipping anything already on the site (phone+make+year),
repeats inside the batch, posts with no year, and non-cars. Done first for
dealspote (99 ads).
`listings.social_posted_at` marks listings already posted to social, so they
are not posted twice. Every social caption credits the broker
("📢 الإعلان من حساب @handle") and links to `carsuae.net/car/<id>`.
Metricool rejects `twitterData` unless twitter is a provider.

**Broker outreach lists (owner rule, 2026-10-23):** before putting any broker
account on an outreach list, open its Instagram profile and check it is active
(latest feed post within the last few days). Never list or contact inactive
accounts (e.g. smsar_fujairah: last post June 2020). Check dates via
`/p/<code>/` og:description ("on <date>"), not the media API, which Instagram
blocks after heavy pulls (a 198-post pull from 70x triggered a checkpoint).

**Confirmation messages (owner rule, 2026-10-24):** whenever a new broker
agrees («موافق») and is added, or a new ad from a seller/showroom is
published, send the confirmation on the CarsUAE WhatsApp without asking
first. Seller ad: «هلا فيك 🌷 نزلنا إعلان سيارتك (<السيارة>) على موقعنا 👇
<link> …بلغنا هنا 👍». New broker: thanks + their page
`carsuae.net/dealer/<slug>` + the credit line + "new ads are taken daily".
Any other kind of message still needs the owner's approval.

**Instagram account for reading broker posts (since 2026-10-23):** Chrome has
two Instagram accounts: the brand account `carsuaenet` and `cars00971`, added
only for fetching. Always switch to `cars00971` (account switcher) before
any Instagram fetch; never scrape with `carsuaenet`. Its feed posts were
blocked ("restrict certain activity") after heavy pulls. Our own posting
goes through Metricool and does not use the Chrome session.

## Open work

- Broker outreach follow-up (owner: "review later"): on 2026-10-24 the ~34
  contacted broker accounts were scored by new ads/day and duplicate share.
  Worth following up: smsar_uae_33, smsar_4all, uae_cars_market, lexuscarz,
  smsaruae_971, kfnsmsar, smsar3alain, uaecarsale, smsar__, smsar_car_,
  smsar_988, uaecars, dxb.smsar (~45 new ads/day together). Mostly
  duplicates: smsardxb, smsar_sharjha, smsar.adcars, smsarcars3, smsaruaq0.
  Any reminder message needs the owner's approval.
  New accounts found 2026-10-25 via hashtags (not contacted yet): 971.oldcars,
  sar.suvv, smsar_vtcc, dealspote, smsar_froska, smsarlaqta, motor_car_777,
  smsar.carzz, smsar.seart (~22 new ads/day). Unchecked (Instagram started
  refusing page fetches): uuae.4, car2uae, star_emirates, lexus.570,
  jabri.cars, sold.ae, smsar_4car, smsar_4car2, saad84.90, u.a.ecars.

- **SEO clean-up (2026-11-15)**, after Search Console showed 11 pages indexed
  and ~2,560 "Discovered – currently not indexed" (site ~6 weeks old):
  the sitemap lists English copies only for main pages (no `/en/car`,
  `/en/used-cars/<make>/<model>`, `/en/dealer`; they stay reachable via
  hreflang); model pages need `MIN_MODEL_LISTINGS` (3) live cars to be in the
  sitemap and are `noindex, follow` below that. `/vin-check` (top search term
  «رقم الشاصي») has a full guide + FAQ (FAQPage JSON-LD) from
  `src/vin-guide.js`, shown by both `vinPage()` and `VinCheck`. Car pages get
  a summary paragraph (`carSummary` in seo-data.js; English built in
  page.js) plus links to the VIN check and the inspection article.
  Round 2 (same day): seller descriptions are shown through
  `displayDescription()` (seo-data.js: drops hashtags, phone numbers and copied
  broker disclaimers; keeps the credit line and our deposit warning; the row
  itself is unchanged). Make/model/city pages show a market summary from
  `categoryIntro()` (typical price, common years, top models/makes, emirates,
  plus a buying-guide link from `GUIDE_FOR`), server and app, Arabic only.
  New article `used-car-websites-uae`. Home Organization JSON-LD has `sameAs`
  (Instagram carsuaenet, TikTok carsuae60, Facebook page 1345503605319704).
- **IndexNow (since 2026-11-19, no computer needed):** `indexnow_submit(hours)`
  in Supabase (SQL in `indexnow.sql`) posts live car pages and news to
  api.indexnow.org (Bing/Yandex; Google ignores IndexNow) through pg_net;
  pg_cron job `indexnow-daily` runs it at 03:17 Dubai for the last 26 h.
  Key file `public/27f263a090f418336e799365678c8097.txt`. Runs log to
  `ops_runs` (task 'indexnow'); replies in `net._http_response`. Google
  «طلب الفهرسة» has no allowed API (the Indexing API is for jobs/livestreams
  only, owner chose not to use it): do it by hand in Search Console, ~10/day.
  On 2026-11-19, 9 pages were requested; brand pages and Abu Dhabi/Al Ain/
  Dubai/Sharjah city pages were already indexed.
- **Google daily, no computer (since 2026-11-21):** Supabase function
  `gsc-daily` (source in `supabase/functions/gsc-daily`), pg_cron job
  `gsc-daily` at 07:37 Dubai via `run_gsc_daily()`. It re-submits
  `/sitemap-latest.xml` (main pages + anything from the last 3 days, served by
  api/sitemap.js) and `/sitemap.xml`, then inspects up to 90 key pages with the
  URL Inspection API into `public.gsc_index_status` (skips pages indexed and
  checked in the last 7 days). Logs to `ops_runs` task 'gsc-daily'. The submit
  needs the service account gsc-reader@sapient-hub-514620-e9 to be a FULL user
  in Search Console (set to «كامل» by the owner on 2026-11-21; submit then returned 204). First run: 19 of 90 key
  pages indexed; many make/model pages "unknown to Google", so home/browse/
  city/budget pages now link every make plus «موديلات مطلوبة» (models with
  ≥3 cars), and car pages carry the same link block (`relatedLinks`).
- **2026-11-21 (owner):** articles task now 3 a week (Mon/Wed/Sat 09:53,
  mostly model buying guides for the most-listed models, with real CarsUAE
  prices); news task must publish exactly 2 a day (fallbacks: GCC story,
  current UAE rule/season reminder, or a CarsUAE price snapshot from SQL) and
  logs `ops_runs` task 'news'. Edge function `ig-broker-fetch` v10 skips
  motors_uae, souq_uae, smsar2rak (personal accounts, pulled by hand in
  Chrome) and smsar_fujairah (inactive since 2020).
- **New-car prices (since 2026-11-21, owner):** `/new-cars` and
  `/new-cars/<slug>` from `src/new-cars.js` (`NEW_CAR_BRANDS`), built as
  Arabic-only info pages (`newCarInfoPages()` merged into INFO_PAGES; /en is
  noindex), linked from the footer and from the used make page. Prices ONLY
  from the brand's official UAE site, with the date checked: BYD
  (byduae.ae, embedded JSON `Price_From`), Chery (cheryuae.com model pages),
  MG (mg-uae.com model pages), Toyota (toyota.ae/en/new-cars/) and Lexus
  (lexus.ae/en/new-cars/), both Al-Futtaim with the same `Price_From` JSON as BYD,
  Nissan (en.nissan-dubai.com model pages + `Retail with VAT` JSON; Dubai
  prices), Chevrolet (chevroletarabia.com/ae-en), GMC (gmcarabia.com/ae-en),
  Mazda (mazda-uae.com), all checked 2026-11-21. Kia, Hyundai, Honda,
  Mitsubishi, Ford: no prices found on their sites. Monthly refresh: scheduled
  task «CarsUAE تحديث أسعار السيارات الجديدة». Jetour, Geely and
  Changan official sites show no prices (quote request only), so they are
  not listed; other marketplaces disagree by tens of thousands of dirhams.
- SEO: carsuae.net is verified in Google Search Console (Domain property, TXT
  record in Namecheap) and `https://carsuae.net/sitemap.xml` was submitted on
  2026-10-10. Model pages and dealer pages are live and in the sitemap.
- Apple sign-in button exists but needs an Apple Developer account.
- Phone OTP: waiting on Twilio compliance approval.
