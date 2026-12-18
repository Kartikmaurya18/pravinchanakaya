# Chanakya Cement Products website

The site for https://www.chanakyacement.com. It is React, built by Vite into ready HTML pages, and hosted on Vercel.

## Run it

```
npm install
npm run dev        # work on the site at http://localhost:3000
npm run build      # build every page into dist/
npm run preview    # look at the built site
```

## Change something

| To change | Edit |
| --- | --- |
| A price | `src/config/prices.ts`. `null` shows "Ask for price" |
| Phone or WhatsApp number | `src/config/contact.ts` |
| Address, hours, email | `src/config/business.ts` |
| Homepage or price page text, English and Hindi | `src/content/` |
| Menu, footer and calculator text | `src/content/strings.ts` |
| Any other page | `src/pages/` |
| Page titles and descriptions | `src/routes.ts` |
| Colours and layout | `src/styles/site.css` |
| Price calculator (the दाम section) | `src/components/DaamCalculator.tsx`, text in `src/content/daam.ts`, districts in `src/config/districts.ts`. The rate comes from `src/config/prices.ts` |

When you edit a page, also change its `updated` date in `src/routes.ts`. The sitemap uses it.

## Add a page

1. Create the page in `src/pages/`.
2. Add it to `src/routes.ts`. The build writes the HTML, head tags, breadcrumb and sitemap entry from there.
3. For a product, also add it to `src/config/productPages.ts`.

Add a city page only for a place with a finished project (see `OWNER-TODO.md`).

## Add a photo

Put WebP copies in `src/assets/images/webp/`, named `name-400.webp`, `name-800.webp` and `name-1200.webp`, each under 150 KB. Then use `<Photo name="name" ... />`.

The photo on the homepage's first screen is the `hero-*.webp` set. Its plain blue sky blends into `--sky` in `src/styles/site.css`, so change both together.

## Settings

Set these in Vercel under Project Settings > Environment Variables. Both are optional.

| Name | What it does |
| --- | --- |
| `VITE_GA_ID` | Turns on Google Analytics 4 |
| `VITE_ENQUIRY_SHEET_URL` | Saves enquiries in a Google Sheet. See `docs/enquiry-sheet/README.md` |

Analytics events: `whatsapp_click`, `call_click`, `price_calculated`, `quote_request`. None of them carries a name, phone number, size or price.

## Contact form email

The form sends through EmailJS. The account details are in `src/config/emailjs.ts`. The template can use these fields: `from_name`, `from_email`, `reply_to`, `phone`, `subject`, `message`, `inquiry_type`, `timestamp`.

Email is optional on the form, so `reply_to` can be empty and `from_email` can be "Not given".
