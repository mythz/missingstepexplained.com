# missingstepexplained.com

The website of **The Missing Step** (YouTube [@MissingStepExplained](https://www.youtube.com/@MissingStepExplained)):
a "video of the day" home page that always leads with the newest video, and a page per video
with its chapters, the question, the hidden missing step, the article, key facts, transcript,
the research behind it and its sources.

A static Next.js export deployed to GitHub Pages. Node 24+.

```sh
npm ci
npm run dev                                   # http://localhost:3000
MSE_PREVIEW_UNPUBLISHED=1 npm run dev         # also shows pages of videos that aren't public yet
npm run check                                 # tests, typecheck, static build into out/
npm start                                     # serve out/ like GitHub Pages
```

## Where the content comes from

Pages are generated from data the production repo writes, never edited by hand here:

| Path | What | Written by |
| --- | --- | --- |
| `content/videos/<slug>.json` | One video: YouTube id and status, title, series, summary, hook, missing step, chapters, key facts, sources, transcript | `channels-info/build-website.sh` in the cueforge repo |
| `content/videos/<slug>.md` | The article ("The full story"), Markdown | the video's `website.md` |
| `content/videos/<slug>.research.md` | The research reports and fact check | the video's `research/` folder |
| `content/media/<slug>/` | `thumb.webp`, `og.jpg`, `ch-NN.webp` chapter frames | build-website.sh (ffmpeg) |
| `content/channel.ts`, `content/series.ts` | Channel details and the four series | by hand |

In the cueforge repo, after a video is uploaded:

```sh
cd channels-info
./build-website.sh channels/<agent>/videos/<NNN-slug> --init      # draft metadata.json's "website" block
./build-website.sh channels/<agent>/videos/<NNN-slug> --publish   # export, test, build, commit and push
./build-website.sh --all --publish                                 # re-export everything, refresh statuses
```

## Only public videos are shown

A video's page, its media, its sitemap and RSS entries and every link to it appear only once
the video is **public on YouTube**, so the embedded player always works:

- `status: public`, or `status: scheduled` whose `publishAt` has passed (`lib/visibility.ts`).
  Statuses are refreshed from the YouTube API on every `build-website.sh` run.
- `scripts/sync-media.ts` runs before every build and copies media for published videos only
  into `public/media/` (git-ignored); data for unreleased videos never reaches `out/`.
- The Pages workflow also rebuilds **hourly**, so a committed scheduled video's page goes live
  on time. The home page shows only the *time* of the next video.
- `MSE_PREVIEW_UNPUBLISHED=1` is ignored in CI.

This repository is public, so `build-website.sh --publish` commits a video's content only once
the video is public; unreleased exports stay local and untracked. The operator runs
`./build-website.sh --all --publish` hourly to release each page within the hour.

## Layout

| Route | Page |
| --- | --- |
| `/` | Video of the day, the missing-step reveal, countdown to the next video, the staircase of recent videos, series, "steps climbed" progress |
| `/videos/` | Every published video, grouped by series |
| `/videos/<slug>/` | The video page (VideoObject + chapter Clips JSON-LD) |
| `/about/` | The channel's promise and series |
| `/feed.xml`, `/sitemap.xml` | RSS and sitemap of published videos |

Design: deep navy `#0E1A2B` and amber `#F5A623` on a blueprint grid, the dashed amber outline
of the logo's missing step; Montserrat and Inter (self-hosted, OFL). Dark by default with a
"blueprint paper" light theme. Tokens are in `app/tailwind.input.css`.

## Deployment

`.github/workflows/pages.yml` tests, typechecks, builds and deploys on every push to `main`,
hourly, and on manual dispatch. The custom domain `missingstepexplained.com` is set in
`site.config.json` (and as the Pages custom domain in the repository settings).

## Analytics

`googleTagId` in `site.config.json` sets the Google tag: a GA4 measurement ID (`G-…`, sent
straight to Google Analytics) or a Tag Manager container (`GTM-…`, with GA4 configured inside
the container). Leave it empty to turn analytics off. It loads only in production builds, never
in `npm run dev`.
