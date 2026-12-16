<p align="center">
  <img src="assets/mark.svg" alt="MarkO" width="88" height="88">
</p>

<h1 align="center">MarkO Documentation</h1>
<p align="center"><strong>The complete manual for MarkO — the organic food &amp; vegetable storefront and multi-vendor marketplace platform on Django.</strong></p>
<p align="center">
  <a href="https://marko.dakidarts.com"><img alt="Documentation" src="https://img.shields.io/badge/docs-marko.dakidarts.com-6BB252?style=for-the-badge"></a>
  <a href="https://demo-marko.dakidarts.com"><img alt="Live demo" src="https://img.shields.io/badge/demo-live-364127?style=for-the-badge"></a>
  <img alt="Django 5.2" src="https://img.shields.io/badge/Django-5.2-0C4B33?style=for-the-badge&logo=django&logoColor=white">
  <img alt="Tests" src="https://img.shields.io/badge/tests-698%20passing-6BB252?style=for-the-badge">
  <img alt="Editions" src="https://img.shields.io/badge/editions-Dakidarts%20%2F%20Codester%20%2F%20Demo-364127?style=for-the-badge">
</p>
<p align="center">
  <a href="https://marko.dakidarts.com"><b>Read the manual online</b></a> &middot;
  <a href="https://demo-marko.dakidarts.com"><b>Open the live demo</b></a> &middot;
  <a href="https://dakidarts.com/shop/marko/"><b>Buy MarkO</b></a>
</p>

---

## What is inside

MarkO is a complete organic storefront and multi-vendor marketplace platform built on Django 5.2. Every public page is a CMS document edited in a three-pane **Content Studio**, and every shop operation runs from the staff console, **Space**.

- **Storefront** — 44 CMS-driven page designs, shop filters, product variants with stock reservation, cart, checkout, delivery windows, wishlist, subscriptions and a six-language RTL-ready UI.
- **Content Studio** — layer tree, live device preview, schema-driven inspector, drafts, revisions, locking, presets, theme tokens, menus, SEO and embeds.
- **Space console** — 30+ paginated resource lists, analytics, orders and fulfilment, payouts, support tickets, webhooks and role-based access.
- **Commerce & payments** — Stripe, PayPal, Flutterwave and Paystack with signed webhooks, exactly-once settlement, refunds, gift cards, coupons and tax.
- **Email Studio** — a WYSIWYG block editor with media-library picking, a gallery of live previews, and editable transactional designs for every built-in email.
- **Banner Studio** — 12 banner and popup templates with images or video, scheduling, frequency rules and tracking.
- **Media library** — folders, a telemetry drawer, bulk actions, a reusable picker, S3 + CloudFront storage and a local-to-CDN sync command.
- **Marketplace mode** — vendor directories, tabbed stall pages, follows, chat and payouts, switched on by a single admin setting.
- **Customer account centre** — profile photo, sidebar navigation, orders, subscriptions, addresses, messages, reviews and GDPR export/delete.

## Screenshots

| Storefront | Content Studio |
| --- | --- |
| ![Storefront home](assets/screens/storefront-home.png) | ![Content Studio](assets/screens/studio-editor.png) |
| **Email Studio** | **Banner Studio** |
| ![Email Studio editor](assets/screens/email-editor.png) | ![Banner Studio](assets/screens/banner-studio.png) |
| **Media library** | **Account centre** |
| ![Media library](assets/screens/media-library.png) | ![Account centre](assets/screens/account-centre.png) |
| **Space dashboard** | **Vendor marketplace** |
| ![Space dashboard](assets/screens/console-dashboard.png) | ![Vendor directory](assets/screens/marketplace-vendors.png) |

## Documentation site

This repository is the generated HTML manual published at **https://marko.dakidarts.com**. It is built from the application repository with:

```bash
.venv/bin/python scripts/build_documentation.py
```

- `index.html` — landing page with features, editions and screenshot tour
- `features.html` — every capability grouped by surface
- `content-studio.html`, `commerce.html`, `marketplace.html`, `newsletter.html`, `email-studio.html`, `operations.html` — product guides
- `installation.html`, `configuration.html`, `deployment.html`, `licensing.html`, `distribution.html`, `updates.html`, `testing.html` — setup and shipping
- `reference.html` — URLs, commands, models, sections and template tags

Screenshots live in `assets/screens/` and are captured from the running app; rebuild after any UI change. Do not edit the HTML by hand — edit the generator in `scripts/` and rebuild.

---

<p align="center"><sub>Built 2026-12-16 &middot; MarkO 1.0.0 &middot; &copy; 2026 Dakid Arts</sub></p>
