# Project memory

## Product intent & audience

- Marketing/SEO site for **CTC Restoration**, a water damage restoration company in Phoenix, AZ — Vite + React (router installed).
- Audience: Arizona homeowners needing emergency water damage services; conversion is **phone calls only** (`tel:+16025796119` on every CTA including sticky mobile bar). No forms, chat widgets, or online booking.
- Local SEO core: templated service-location pages at `/{service-name}-{city}-az` — 10 services × 10 cities = 100 pages (107 URLs in sitemap).
- Homepage is content-rich (per user request "per jada content hona chahiye"): 10 service image cards, city links section, "Signs of Water Damage" section, and FAQs.

## Brand personality & voice

- Premium, professional, trustworthy emergency-services tone; direct CTAs ("Call Now").
- User communicates in Hindi/Hinglish; UI copy stays in English.
- Strict factual accuracy policy: no invented founding dates, staff names, years of experience, licenses, certifications, hours, ratings, reviews, awards, or testimonials. Unknowns stated plainly.

## Visual design & UX direction

- Navy + aqua/blue brand palette; custom water-drop favicon and matching logo; dark navy sections used for emphasis (e.g., warning-signs section).
- Lucide icons; Tailwind CSS; `@/` path alias; React hooks (per `.bolt/prompt` stack instructions).
- Pages: Home, About, Services, Service Areas, templated service-location pages, Contact (exact supplied Google Maps iframe, unmodified, responsive container), Privacy Policy, Terms, custom 404.
- Header has two scrollable dropdown panels — Services (10) and Service Areas (10 cities). Footer lists all service/city links.
- Homepage sections: hero, 10 service cards (each with image, full-name link, Call Now button), "Signs of Water Damage" (4 warning signs: ceiling stains, bubbling paint, warped floors, musty odors), 10-city service areas, 6 detailed FAQs, internal links throughout.
- Mobile-first responsive; sticky mobile Call Now bar; accessible nav.

## Decisions, constraints & rationale

- Services (10): Water Damage Restoration, Water Removal, Water Extraction, Structural Drying, Water Damage Cleanup, Flood Damage Cleanup, Water Damage Repair, Ceiling Water Damage Repair, Wall Water Damage Restoration, Basement Water Removal.
- Cities (10): Phoenix, Scottsdale, Tempe, Mesa, Chandler, Gilbert, Glendale, Peoria, Surprise, Goodyear — all AZ (user-authorized expansion); each templated page uses unique local context to avoid thin/doorway content.
- **CTA/link labels**: user explicitly rejected generic "Learn More" — all card links must use full service names, e.g. "Water Damage Restoration in Phoenix" / "Structural Drying in Phoenix". Apply this pattern to future links/CTAs.
- Templated service-location page component renders all combos; hardcoded Phoenix page replaced by route; build and type check pass.
- Verified business facts: CTC Restoration LLC, 3145 N 33rd Ave, Phoenix, AZ 85017; phone (602) 579-6119; active LLC managed by Carlos Toro since 2016 (supplied Google listing + AZ Corporation Commission).
- JSON-LD per page: LocalBusiness, Service, BreadcrumbList; unique title/description/canonical, single H1; sitemap.xml (107 URLs) and robots.txt present and verified.
- Old site (ctcrestorationservice.com) is a parked domain — not inspectable; 301 redirects pending user's old URL list.
- Structured data/content contain only verified facts (plus user-authorized service/city expansion).

## Open questions & assumptions

- User to supply old indexed URLs for 301 redirects.
- Still unverified: operating hours, insurance/certification claims — need confirmation before adding.
- Assumption: single physical location serving Phoenix metro + listed 9 satellite cities per user's direction; actual service coverage beyond Phoenix unconfirmed.