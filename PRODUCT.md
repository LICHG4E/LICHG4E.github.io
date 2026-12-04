# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Static HTML/CSS/JS on GitHub Pages, custom domain `jesser.is-a.dev` (CNAME). No build step; each page is one self-contained HTML file.

## Users

- **Recruiters and engineering leads** reading the portfolio (`index.html`) and the CV page (`cv/index.html`). They are deciding whether to contact Jesser Hamdi for a full-time software engineering role, usually in a minute or two on a laptop, sometimes from a LinkedIn link on a phone.
- **Muslims looking at SalahMate** (`app_page.html`), coming from the Play listing, a YouTube short or a Facebook post. They are deciding whether to install the app. Many read Arabic or French.

## Product Purpose

A personal site with two jobs: get Jesser hired, and send people to SalahMate on Google Play. It also hosts `app-ads.txt` for AdMob and the Google site-verification files. These must stay at the root.

## Positioning

- Jesser ships real products: SalahMate is live on Google Play (v3.0, 7 languages) and has its own on-device Quran recitation model (hifdh mode).
- Engineering range: Flutter apps, an OCR pipeline for company inventory sheets (Apex OCR, PFE at OneTech), ETL and Power BI (Sagemcom), IoT with TensorFlow Lite (PlantCare).
- **Describe Apex OCR modestly (owner, 2026-12-04):** the sheets have a standard layout; the pipeline segments the table cells, PaddleOCR reads the field names, and a CTC model the owner trained reads the handwritten values (99.6% on its test set). The data processing was the hard part. Never present it as a "wow" or novel-research project, and never call the model a custom CNN.

## Operating Context

- SalahMate facts and copy come from the SalahMate repo: `screenshots/store/final/store_listing_import.md` (7-language listing) and the store art in `screenshots/store/final/` (icon_512, feature graphic, 8 framed screenshots per language, raw captures in `screenshots/store/raw/`).
- Play link: `https://play.google.com/store/apps/details?id=com.GroveReaper.salahmate.salahmate`.
- Legal pages live at `jesser.is-a.dev/SalahMate_privacy_policy/` (the old lichg4e.github.io URLs redirect there) (privacy, terms, delete account). SalahMate contact: `jhmobileapps.dev@gmail.com`.
- The owner also runs the Rouh Al-Quran YouTube channel (`rouh-al-quran/`, not part of this redesign).

## Capabilities and Constraints

- URLs stay as they are: `index.html`, `app_page.html`, `cv/index.html`, `cv.pdf`, `app-ads.txt`, `rouh-al-quran/`.
- The SalahMate page offers English, Arabic (RTL) and French.
- Ads copy rules from the app apply: reverent wording, no streak or score talk, "SalahMate" in Latin letters in every language.

## Brand Commitments

- SalahMate's identity is the store art: night-blue sky, geometric star pattern, crescent, warm gold headings, blue app icon with crescent, star and open Quran. The site page must look like the same brand as the Play listing (owner's choice, 2026-12-04).
- The portfolio gets a new identity (owner's choice, 2026-12-04); the old code-editor theme is retired.
- No Bizerte or Tunisia theming anywhere (owner, 2026-12-04).
- Layouts must be fluid and scalable (no fixed widths), so content can grow without UI breakage.

## Evidence on Hand

- Real: SalahMate on Google Play, store screenshots in 7 languages, the Apex OCR PFE (2026), Sagemcom internship (July 2024), FSB engineering degree (2023–2026), DataCamp AI Engineer for Developers Associate, CV PDF.
- Absent: user counts, ratings, reviews and testimonials. Never invent them.

## Product Principles

1. Show the work. A real screenshot beats a claim.
2. One clear action per page: contact or download CV on the portfolio, install on the SalahMate page.
3. Content must be visible without JavaScript or scrolling tricks.
