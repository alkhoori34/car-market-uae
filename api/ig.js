// GET /ig — CarsUAE's own "link in bio" page (since 2026-12-13, owner's growth
// push). Instagram captions and story links can't be tapped, so the Instagram
// bio links here: the cars we posted to social media, newest post first, as big
// tappable cards. Each card opens /car/<id>?s=ig_bio so the visit and any buyer
// contact count under source "ig_bio". Standalone HTML (no React app), noindex,
// edge-cached 60 s.
import { queryListings, esc, fmt, photo } from "./_lib.js";
import { carTitle } from "../src/seo-data.js";
import { imgSrc } from "../src/img.js";

const FIELDS = "id,make,model,year,price,mileage,city,specs,image,images,social_posted_at,duplicate";

export default async function handler(req, res) {
  let rows = [];
  try {
    ({ rows } = await queryListings([
      ["select", FIELDS],
      ["social_posted_at", "not.is.null"],
      ["duplicate", "not.is.true"],
      ["order", "social_posted_at.desc"],
      ["limit", "40"],
    ]));
  } catch (e) {
    console.error("ig", e);
  }
  const src = String((req.query && req.query.s) || "ig_bio").replace(/[^a-z0-9_]/gi, "").slice(0, 30) || "ig_bio";
  const cards = rows.map((l) => {
    const img = photo(l);
    const facts = [l.mileage ? `${fmt(l.mileage)} كم` : "", l.specs, l.city].filter(Boolean).join(" · ");
    return `<a class="c" href="/car/${esc(l.id)}?s=${src}">
  ${img ? `<img src="${esc(imgSrc(img, 640))}" alt="${esc(carTitle(l))}" loading="lazy" width="640" height="400">` : ""}
  <div class="t"><b>${esc(carTitle(l))}</b><span>${esc(facts)}</span>
  <em>${l.price ? `${fmt(l.price)} درهم` : "السعر عند التواصل"}</em><u>رقم البايع وواتساب ←</u></div></a>`;
  }).join("\n");

  const html = `<!doctype html>
<html lang="ar" dir="rtl"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>سيارات CarsUAE — آخر السيارات في إنستغرام</title>
<meta name="robots" content="noindex, follow">
<meta name="description" content="آخر السيارات اللي نزلناها في حساباتنا. اضغط على السيارة وتواصل مع البايع مباشرة.">
<link rel="icon" href="/favicon.ico">
<style>
*{box-sizing:border-box}body{margin:0;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Tahoma,sans-serif;background:#f5f7fa;color:#111}
header{background:#fff;border-bottom:1px solid #e5e7eb;padding:14px 16px;text-align:center}
header a{font-weight:800;font-size:22px;color:#111;text-decoration:none}header a span{color:#1d4ed8}
header p{margin:6px 0 0;font-size:14px;color:#555}
main{max-width:560px;margin:0 auto;padding:12px;display:flex;flex-direction:column;gap:12px}
.c{display:block;background:#fff;border:1px solid #e5e7eb;border-radius:14px;overflow:hidden;color:inherit;text-decoration:none}
.c img{display:block;width:100%;height:auto;aspect-ratio:16/10;object-fit:cover;background:#e5e7eb}
.t{padding:10px 12px 12px;display:flex;flex-direction:column;gap:3px}
.t b{font-size:17px}.t span{font-size:13px;color:#555}.t em{font-style:normal;font-weight:800;font-size:16px}
.t u{text-decoration:none;color:#1d4ed8;font-weight:700;font-size:14px;margin-top:2px}
.all{display:block;text-align:center;background:#1d4ed8;color:#fff;border-radius:12px;padding:14px;font-weight:800;text-decoration:none}
</style></head><body>
<header><a href="/?s=${src}" dir="ltr">Cars<span>UAE</span></a><p>آخر السيارات اللي نزلناها 👇 اضغط على السيارة وتواصل مع البايع</p></header>
<main>
${cards || `<p style="text-align:center">ما في سيارات الحين.</p>`}
<a class="all" href="/used-cars?s=${src}">تصفح كل السيارات في الموقع</a>
</main></body></html>`;

  res.statusCode = 200;
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.setHeader("Cache-Control", rows.length ? "public, s-maxage=60, stale-while-revalidate=600" : "no-store");
  res.end(html);
}
