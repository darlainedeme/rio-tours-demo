# Rio with Ernani

[English](https://darlainedeme.github.io/rio-tours-demo/) · [Português](https://darlainedeme.github.io/rio-tours-demo/pt/) · [Español](https://darlainedeme.github.io/rio-tours-demo/es/) · [Français](https://darlainedeme.github.io/rio-tours-demo/fr/)

A static concept preview for Rio guide Ernani Rocha Queiroz. Each language has a homepage and six proposed itineraries. These routes are ideas for discussion. Travellers confirm the details, timing, cost and terms directly with the guide.

The visitor can choose interests, language, group size and pace, review a draft and open WhatsApp or email. The website does not submit or retain enquiries, take payments, promise availability or confirm reservations. Opening an external service shares the prepared text with that service. The visitor still chooses whether to send it. A copy option works without a messaging app.

## Run on your computer

Use Node.js 24 and npm. Run these commands from the directory that contains this README.

```sh
npm ci
npm run dev -- --host 127.0.0.1
```

Open the URL printed in the terminal, usually [the local development address](http://127.0.0.1:5173/rio-tours-demo/). Source changes regenerate the pages. Refresh after a restart. To check the exact production build, run the following commands.

```sh
npm test
npm run build
npm run preview -- --host 127.0.0.1
```

The preview usually runs at [port 4173](http://127.0.0.1:4173/rio-tours-demo/). Keep the server running while browsing. The compiled HTML uses the repository base path, so a file URL alone will not resolve its assets.

## How the site is built

Vite and vanilla JavaScript generate 28 static HTML pages from shared templates and language records. No runtime framework, third-party script, cookies, analytics, remote font service, paid API, database or application server is required. The Pages host serves the finished files in `dist/`. Files in `.pages/` and `dist/` are generated and safe to regenerate.

| Edit | Location |
| --- | --- |
| Public URL, preview flag, contact, guide, official sources, languages, route timing and photography | `src/config.js` |
| Intro, personal story, biography, navigation, FAQ and labels | `src/copy.js` |
| Six tours in each language | `src/tours.js` |
| Photography metadata, credit links and translated descriptions | `src/images.js`, `src/alt.js`, `public/photos/`, [credits](CREDITS.md) |
| Planner strings, matching rules and client-side validation | `src/words.js`, `src/planner.js` |
| Layout, metadata and structured data | `src/render.js`, `src/style.css` |
| Navigation, carousel, dialogs and review mode | `src/client.js` |
| HTML generation, public base path, sitemap and robots | `vite.config.js` |
| Tests and publication | `tests/site.test.js`, `.github/workflows/deploy.yml` |

For common changes see [Editing the website](EDITING.md).

## Preview and search indexing

The preview has a footer label and a noindex, nofollow, noarchive meta tag on every page. The crawler file allows pages to be read so the noindex directive is visible. The sitemap exists but is not advertised in robots.txt until approval. GitHub Pages project paths share the host’s root robots file, so the page-level tags are important. This is a public preview. Noindex and the optional review query are not access controls.

Append `?review=1` to a page URL to reveal short numbered prompts. The default site hides them. All data committed here must be suitable for public viewing. Keep source exports, guest information, review documents, delivery archives, local configuration and secrets outside the repository. No business start year, reviews or prices should be inferred.

## Deploy with GitHub Pages

The GitHub Actions workflow publishes on pushes to main and also supports manual runs.

1. In the repository, go to **Settings → Pages → Build and deployment**. Choose **GitHub Actions**.
2. Confirm that **Settings → Actions → General** permits the official GitHub actions in the workflow. The build uses the committed lockfile, runs the tests, generates the site and uploads only `dist/`.
3. Push changes to main. For a manual redeploy choose **Actions → Publish Rio preview → Run workflow → main**.
4. Open the deployment URL. Check a nested tour directly, change languages, open the planner, compare the WhatsApp and email drafts, and confirm there are no missing images. Test without sending a message.

For a fork, update `site.url` in `src/config.js` before building. Include the full origin and repository path with a trailing slash. The Vite base, language links, canonical URLs, social images, sitemap and structured data all use it. No personal access token belongs in this project. See the [GitHub publishing instructions](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

## Custom domain

Verify the domain with GitHub first. Add the exact hostname in **Settings → Pages → Custom domain** before pointing DNS at GitHub. A www subdomain uses a CNAME to `darlainedeme.github.io`, without the repository path. For a root domain use the [current GitHub Pages DNS instructions](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site). Avoid wildcard records.

Change `site.url` to the full HTTPS address with a trailing slash, typically `https://www.example.com/`. Rebuild and deploy. Configure the domain through Pages settings for this Actions deployment. When the certificate is available enable **Enforce HTTPS**. Verify both host variants, nested routes, language switches, unfurls and the sitemap. Update public links. Leave preview mode enabled until the site and image permissions have been approved for the final use.

## Verification and rights

The guide block links to [Cadastur](https://cadastur.turismo.gov.br/) and the [Ministry’s Q3 2026 register](https://dados.turismo.gov.br/pt_BR/dataset/prestadores-de-servicos-turisticos-guia-turismo_2/resource/097c1fb2-1ab6-40d7-9b39-e8d46d689ffd). When refreshing the quarter, check the full name, municipality and certificate together and update the worksheet reference in all four languages.

Photographs have individual permissions and credits in [CREDITS.md](CREDITS.md). Fonts are locally served under the SIL Open Font License. The Newsreader webfonts have been subset and optimised for the supported languages. Permission for the tour account images applies to this preview. Check rights before reusing them elsewhere.
