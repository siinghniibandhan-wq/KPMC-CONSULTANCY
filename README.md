# KPMC Consultancy website

Responsive static website for KPMC Consultancy, an initiative of KPMC Enterprises.

## Project files
- `index.html` — home page and enquiry form
- `styles.css` — responsive visual system and accessibility states
- `script.js` — mobile navigation, enquiry email preparation and footer year
- `favicon.svg` — lightweight brand favicon
- `privacy.html` / `terms.html` — plain-language website notices to review before launch
- `404.html` — friendly not-found page
- `tests/smoke-test.mjs` — dependency-free structural smoke checks
- `.github/workflows/quality.yml` — automated checks on pushes and pull requests

## Run locally
Open `index.html` in a browser. No build step or package installation is needed.

Run the smoke checks with Node.js 20 or later:
```sh
node tests/smoke-test.mjs
```

## Required before public launch
1. Set `ENQUIRY_EMAIL` in `script.js` to the verified KPMC business mailbox. The form intentionally does not send to a placeholder address.
2. Confirm the legal entity name, business address, phone/WhatsApp, service scope and final pricing.
3. Review the privacy and terms notices with the business owner/legal adviser; they are starter disclosures, not legal advice or a substitute for a tailored contract.
4. Configure a real enquiry endpoint or CRM if enquiries must be transmitted and stored centrally. The current static form uses the visitor's email application after the mailbox is configured; it does not store submissions.
5. Connect Razorpay only after merchant credentials and a secure server-side integration exist, including order creation, signature verification, webhooks, refunds and applicable policy pages. No payment processing is enabled.
6. Confirm applicable tax, incorporation, professional-services and pharmacy regulations with the relevant qualified professionals/authorities. The pharmacy page is an information-publishing solution, not a compliance certification.
7. Choose a hosting provider, connect the domain, enable HTTPS and verify the live domain before adding canonical URLs, sitemap and search-console ownership.

## Deployment
The site is static and can be hosted on GitHub Pages, Cloudflare Pages, Netlify or any standard static host. GitHub Pages must be enabled for this repository in its Settings → Pages area; this repository change alone does not publish the site.

## Scope and pricing
Package prices and delivery estimates are indicative website package information. Confirm the exact deliverables, exclusions, taxes, recurring costs and timeline in a written proposal before accepting payment.
