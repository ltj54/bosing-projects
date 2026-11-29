# BOSING website concept

English-language concept: a focused front page and one project-case layout. This is a preview, not BOSING's production website. The public example uses no portfolio photos or private correspondence. Pages are marked `noindex`; this does not make the preview private. The contact form is a disabled mock-up; it has no endpoint or tracking.

## Run locally

Use Node.js 24 and run `npm ci`, then press **Start bosing-projects** in the IDE or use `npm run dev`. Open [the preview](http://127.0.0.1:3112/bosing-projects/).

Routes and styles are in `app/`, checks in `scripts/`, and the IDE configuration in `.run/`. Verify with `npm run lint`, `npm run build` and `npm run check:export`. Use the [GitHub repository](https://github.com/ltj54/bosing-projects) with Pages configured to use GitHub Actions; the first push to `main` builds and deploys `out/` to [the public preview](https://ltj54.github.io/bosing-projects/). Do not add domain, emails or external services to the deployment. Agree subsequent pushes with Lars.
