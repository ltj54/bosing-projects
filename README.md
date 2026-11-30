# BOSING website concept

Bilingual concept with company, services, project and contact pages. The portfolio includes case studies for Krimpen, Middenmeer, Vlaardingen and Antwerp, plus an industrial and marine project archive. English is the default and Dutch is under `/nl/`. Pages are marked `noindex`.

The local preview uses the [grey BOSING logo](https://bosing-bv.net/images/design/bosing_grey.png) and two photos from BOSING's existing website ([Krimpen site](https://bosing-bv.net/images/news/tennet-krimpen-5.jpg), [insulators](https://bosing-bv.net/images/news/tennet-krimpen-6.jpg)). Confirm approval before committing or publishing these assets.

## Run locally

Use Node.js 24 and run `npm ci`, then press **Start bosing-projects** in the IDE or use `npm run dev`. Open [the preview](http://127.0.0.1:3112/bosing-projects/).

To show the test form in the contact dialog, set `BOSING_FORMSUBMIT_TEST_RECIPIENT` in the ignored `.env.development.local` file. GitHub Pages reads the same name from a GitHub Actions repository variable. Use an LTJ test inbox or its FormSubmit alias. The configured destination appears in the exported HTML. Submit sample details and confirm the address in the first message from FormSubmit. The email link stays available when the test recipient is unset.

LinkedIn and Facebook icons are from Bootstrap Icons, copyright 2019–2024 The Bootstrap Authors. [MIT license](https://github.com/twbs/icons/blob/main/LICENSE)

Routes and styles are in `app/`, checks in `scripts/`, and the IDE configuration in `.run/`. Verify with `npm run lint`, `npm run build` and `npm run check:export`. The [GitHub repository](https://github.com/ltj54/bosing-projects) uses GitHub Actions to build and deploy `out/` to [the public preview](https://ltj54.github.io/bosing-projects/) on pushes to `main`. Agree subsequent pushes, domain changes and production hosting with Lars.

## Content sources

- Energy and industrial cases. [Krimpen](https://bosing-bv.net/en/news-all/98-new-150kv-station-in-krimpen-aan-den-ijssel) · [Rotterdam grid upgrade](https://bosing-bv.net/en/news-all/122-always-under-presure) · [Middenmeer EN](https://bosing-bv.net/en/projects-all/144-150kv-station-e) · [Middenmeer NL](https://bosing-bv.net/projecten-2/143-150kv-station) · [Vlaardingen](https://bosing-bv.net/en/news-all/104-bosing-continues-to-grow-steadily) · [Antwerp](https://bosing-bv.net/projecten-2/146-uitbreiding-total-raffinaderij)
- Project archive. [ExxonMobil](https://bosing-bv.net/projecten-2/132-rap-project-exxonmobil-europoort-2) · [Synres-Almoco](https://bosing-bv.net/en/projects-all/153-new-construction-warehouse-synres-almoco) · [Vliko](https://bosing-bv.net/en/projects-all/152-new-location-for-vliko-in-zoeterwoude) · [P55 staircases](https://bosing-bv.net/projecten-2/145-engineering-rvs-trappen-met-led-verlichting-p55) · [Beekmans RVS doors](https://bosing-bv.net/projecten-2/135-schuifdeuren-beekmans-rvs)
- Quality and fabrication. The Dutch CCR lists VCA** certificate 04189148 for BOSING Projects B.V. through 15 June 2028. NCI lists ISO 9001:2015 certificate 08050109 for Bosing Holding B.V. through 5 May 2029. Verify the entities and activities covered by the ISO certificate for each tender. The legacy services page mentions EN 1090. Verify the current EN 1090 certificate and execution class before making those claims. [VCA entry](https://ccr.ssvv.nl/#/details/54760/zO0M-dEPIiB1mbmMEv84huNyh6k) · [NCI certificate search](https://nci-certificering.nl/gecertificeerde-bedrijven/) · [Services and fabrication](https://bosing-bv.net/en/services)
- The four service areas and the design verification process. [Services](https://bosing-bv.net/en/services) · [Systems Engineering](https://bosing-bv.net/en/news-all/141-se)
- Company history, Tuzla and project contact. [Company history](https://bosing-bv.net/en/about) · [PROBOSING in Tuzla](https://probosing.ba/about) · [Amir Jatić’s published work contact](https://stagemarkt.nl/leerbedrijven/profiel_dea1dc00-4c21-e811-80e2-0050568f0ca6) · [Norwegian registered activities](https://virksomhet.brreg.no/nb/oppslag/enheter/938810230)

## Production migration

- Confirm the website operator, contracting entity and current contact and workshop details. Review both language editions and obtain current certification documents before making certification claims for tenders.
- Record written permission for client names, logos, testimonials and project photography before publishing them on the production site.
- Inventory the old pages and media using the Joomla export, sitemaps and Search Console. Map each retained URL to the corresponding new page. Serve permanent server-side redirects on the old URLs, and keep the old domain answering those requests. [Google Search Central migration guide](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes)
- Replace the preview contact workflow with the production destination and verify actual delivery. Publish the production sitemap, canonical and language links, and remove the preview `noindex` setting on the production pages at launch.
