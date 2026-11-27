# Human Operating System (Beta)

A self-reflection test built around 48 everyday situations. After answering the questions, you get a personal profile with scores across 12 original scales, a summary of your strengths, and possible blind spots.

[Take the test](https://cliftontest-test.vercel.app/)

## What’s included

- One question and four answer choices per screen
- A progress bar and back and next buttons
- Progress saved in your browser
- Results across all 12 scales, with a top-five ranking and a summary of strengths and blind spots
- Options to copy your results and share the test link
- A responsive layout for phones and computers

The questions, scales, and scoring are original. This beta is intended for self-reflection. It has not been clinically or psychometrically validated.

## Run locally

Requires Node.js 22.13 or later and pnpm.

```bash
pnpm install --frozen-lockfile
pnpm dev
```

Open [the local app](http://localhost:3000).

## Checks

```bash
pnpm test
pnpm build
```

The interface, questions, and scoring are in `app/page.tsx`. Styles are in `app/globals.css`.
