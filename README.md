# KPMC Consultancy website

Premium responsive corporate website for KPMC Consultancy, an initiative of KPMC Enterprises.

## Files
- `index.html` — website content and sections
- `styles.css` — responsive navy / white / gold visual system
- `script.js` — mobile navigation, enquiry email preparation and current-year footer

## Preview locally
Open `index.html` in a browser. No build step or package installation is required.

## Before production launch
1. Replace `REPLACE_WITH_VERIFIED_BUSINESS_EMAIL` in `script.js` with the confirmed enquiry mailbox.
2. Confirm business phone, address, legal entity details and final service scope before publishing those details.
3. Confirm domain eligibility, hosting, renewal and tax terms for the advertised website packages.
4. Configure a secure server-side enquiry endpoint or CRM if enquiries should be stored centrally. The current static form opens the visitor's email application and does not transmit or store submissions.
5. Integrate Razorpay only after merchant account credentials, payment flow, server-side order creation, signature verification, webhook handling, refund handling and privacy/terms pages are configured. No live payment processing is enabled in this starter.
6. Confirm current legal and pharmacy-specific regulatory requirements with the relevant authority/professional. The pharmacy section is an information-publishing solution, not a compliance certification.

## Deployment
This is a static site and can be hosted on GitHub Pages, Cloudflare Pages, Netlify or any standard static web host. Configure the custom domain and HTTPS in the selected provider's dashboard.
