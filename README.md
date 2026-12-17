# Symphony Music Centre – Public Website (Phase 1)

Static, dependency-free site. Node 18+ only.

## Run locally
    npm run build     # regenerates site/*.html, sitemap.xml, robots.txt
    npm run serve     # http://localhost:8080   (or: npm run dev)

## Structure
    build.mjs            page content + layout (edit text here)
    site.config.json     contact details / social links / site URL (fill the nulls, rebuild)
    site/assets/css      style.css (navy & gold theme tokens in :root)
    site/assets/js       main.js (nav, gallery lightbox, enquiry form validation)
    site/assets/img      optimised images (built by tools/prep_assets.py from Docs/)
    Docs/                source documents (untouched)

## Deploy
Upload the contents of `site/` to any static host (Cloudflare Pages, Netlify, GitHub Pages, cPanel). 
Before launch: set `siteUrl` in site.config.json, rebuild, and add the contact details.

## Enquiry form
No backend yet (by design). On submit it validates, then opens WhatsApp (if `whatsapp` is set) or the
email app (if `email` is set) with the enquiry pre-filled. With neither configured it says enquiries are not yet enabled.
A server-side endpoint can replace this in Phase 2 without changing the page.

## Missing information (shown as gold "to be confirmed" tags on the site)
Address, telephone, WhatsApp, email, operating hours, map, social links, domain name; founding year/history,
mission, vision, values; fees; per-programme age ranges, syllabus, exam affiliations; teacher profiles/photos/qualifications
(only the Director, Amilia Binti Bujang, is named, from the certificates); confirmation that Guitar, Flute, Music Theory
and Ensemble are currently offered (taken from the promotional poster); testimonials; real event photographs.
