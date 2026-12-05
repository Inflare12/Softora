# Softora

**Software built around your needs.**

Softora is a software solutions brand with two offerings:

- **Ready-made software:** practical tools for common small-business workflows.
- **Custom software:** tailored software designed, built, and tested around a customer's requirements.

## Website

The public website is built with Next.js and is designed for deployment on Vercel.

## Current stage

This is the first brand and website foundation. Product concepts shown on the website are planned directions, not released products. We will validate real business problems before building and selling each product.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build

```bash
npm run build
npm start
```

## Brand

- Name: Softora
- Tagline: Software built around your needs.
- Personality: professional, trustworthy, innovative
- Visual direction: deep navy, electric blue, violet, modular geometric mark

## Custom enquiry form

The homepage includes a custom software request form. Its API route sends submissions through Resend.

Configure these environment variables in Vercel before accepting live enquiries:

- `RESEND_API_KEY`: Resend API key
- `SOFTORA_INQUIRY_EMAIL`: inbox that should receive customer requests
- `SOFTORA_FROM_EMAIL`: verified sender address/domain in Resend

The form validates required fields, includes a honeypot field, and uses the customer's email as the reply-to address. Until these variables are configured, the endpoint returns a clear temporary-unavailable message rather than pretending an enquiry was delivered.

## Product downloads

No download links are published until a product has a tested release artifact. Product concepts shown on the homepage are not downloadable software yet.
