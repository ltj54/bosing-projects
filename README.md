# BOSING website concept

English-language concept with a front page and case studies for Krimpen and Middenmeer. Pages are marked `noindex`. The contact section links to BOSING's email address.

The local preview uses the [grey BOSING logo](https://bosing-bv.net/images/design/bosing_grey.png) and two photos from BOSING's existing website ([Krimpen site](https://bosing-bv.net/images/news/tennet-krimpen-5.jpg), [insulators](https://bosing-bv.net/images/news/tennet-krimpen-6.jpg)). Confirm approval before committing or publishing these assets.

## Run locally

Use Node.js 24 and run `npm ci`, then press **Start bosing-projects** in the IDE or use `npm run dev`. Open [the preview](http://127.0.0.1:3112/bosing-projects/).

To test the contact form, set `BOSING_FORMSUBMIT_TEST_RECIPIENT` to your test inbox in the ignored `.env.development.local` file. Submit sample details and confirm the address in the first message from FormSubmit. The static export uses the email link.

Routes and styles are in `app/`, checks in `scripts/`, and the IDE configuration in `.run/`. Verify with `npm run lint`, `npm run build` and `npm run check:export`. Use the [GitHub repository](https://github.com/ltj54/bosing-projects) with Pages configured to use GitHub Actions; the first push to `main` builds and deploys `out/` to [the public preview](https://ltj54.github.io/bosing-projects/). Do not add domain, emails or external services to the deployment. Agree subsequent pushes with Lars.
