# BOSING website concept

Bilingual concept with case studies for Krimpen, Middenmeer, Vlaardingen and Antwerp, plus an industrial and marine project archive. English is the default and Dutch is under `/nl/`. Pages are marked `noindex`.

The local preview uses the [grey BOSING logo](https://bosing-bv.net/images/design/bosing_grey.png) and two photos from BOSING's existing website ([Krimpen site](https://bosing-bv.net/images/news/tennet-krimpen-5.jpg), [insulators](https://bosing-bv.net/images/news/tennet-krimpen-6.jpg)). Confirm approval before committing or publishing these assets.

## Run locally

Use Node.js 24 and run `npm ci`, then press **Start bosing-projects** in the IDE or use `npm run dev`. Open [the preview](http://127.0.0.1:3112/bosing-projects/).

To show the test contact form locally, set `BOSING_FORMSUBMIT_TEST_RECIPIENT` in the ignored `.env.development.local` file. GitHub Pages reads the same name from a GitHub Actions repository variable. Use an LTJ test inbox or its FormSubmit alias. The configured destination appears in the exported HTML. Submit sample details and confirm the address in the first message from FormSubmit. The email link stays available when the test recipient is unset.

Routes and styles are in `app/`, checks in `scripts/`, and the IDE configuration in `.run/`. Verify with `npm run lint`, `npm run build` and `npm run check:export`. The [GitHub repository](https://github.com/ltj54/bosing-projects) uses GitHub Actions to build and deploy `out/` to [the public preview](https://ltj54.github.io/bosing-projects/) on pushes to `main`. Agree subsequent pushes, domain changes and production hosting with Lars.

## Production migration

- Confirm the website operator, contracting entity and current contact and workshop details. Review both language editions and obtain current certification documents before making certification claims for tenders.
- Inventory the old pages and media using the Joomla export, sitemaps and Search Console. Map each retained URL to the corresponding new page. Serve permanent server-side redirects on the old URLs, and keep the old domain answering those requests. [Google Search Central migration guide](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes)
- Replace the preview contact workflow with the production destination and verify actual delivery. Publish the production sitemap, canonical and language links, and remove the preview `noindex` setting on the production pages at launch.
