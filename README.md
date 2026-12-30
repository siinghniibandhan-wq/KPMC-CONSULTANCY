# KPMC Consultancy website

**Legal entity:** KPMC Enterprises  
**Public brand:** KPMC Consultancy  
**Enquiry email:** kpmcenterprise@gmail.com  
**Hosting target:** AWS Amplify Hosting (GitHub-connected static site)

## Project files
- `index.html` — responsive home page, services, enquiry form and Razorpay integration information strip
- `styles.css` — responsive styling and accessibility states
- `script.js` — mobile navigation and enquiry email preparation
- `favicon.svg` — brand favicon
- `privacy.html` / `terms.html` — starter notices requiring owner/legal review
- `404.html` — not-found page
- `amplify.yml` — AWS Amplify build specification
- `tests/smoke-test.mjs` — dependency-free structural smoke checks
- `.github/workflows/quality.yml` — automated checks on pushes and pull requests

## Enquiry handling
The form validates the visitor's entries and opens their default email application with a pre-filled enquiry or call request addressed to **kpmcenterprise@gmail.com**. Visitors can request a preferred date and time; KPMC must confirm the appointment. This static site does not store submissions or send them to a server. Call Now uses **+91 7644841104** and WhatsApp opens `https://wa.me/917644841104`.

## Razorpay
The footer displays a Razorpay integration information strip only. **No Razorpay checkout, payment collection, API keys, or payment processing is enabled.**

## AWS Amplify Hosting setup
1. In AWS Amplify Console, choose **Create new app → Host web app → GitHub**.
2. Authorise Amplify to access this repository and select `siinghniibandhan-wq/KPMC-CONSULTANCY`, branch `main`.
3. Accept the repository's `amplify.yml` build settings. This is a static HTML/CSS/JS site; no framework build or environment variables are required.
4. Save and deploy. Amplify will publish commits pushed to `main`.
5. In Amplify Hosting → Domain management, attach your domain, follow the DNS instructions and wait for HTTPS certificate validation.
6. Test the deployed home page, mobile navigation, internal links, enquiry email flow and 404 page.

**Deployment status:** The repository is configured for Amplify. The AWS Amplify app has not been created or deployed; that requires access to the AWS account/Amplify Console.

## Local checks
Open `index.html` in a browser. Run `node tests/smoke-test.mjs` with Node.js 20 or later.

## Launch review
- Confirm the registered business address and privacy contact details.
- Review the privacy and terms notices against actual hosting/logging and business practices.
- Confirm final scope, prices, taxes, recurring charges and service agreement.
- Confirm regulated work with appropriate qualified professionals/authorities.
- Connect the custom domain and test the live site after deployment.

Website packages are displayed at starting prices: Normal Website ₹5,999; Full Admin Dashboard Website ₹24,999; Enterprise ₹80,000; Website Management ₹25,000. Final deliverables and costs must be confirmed in a written proposal. The Call Now contact is +91 7644841104.
