# Chanakya Cement Products website

The site for https://www.chanakyacement.com. It is React, built by Vite into ready HTML pages, and hosted on Vercel.

## Run it

```
npm install
npm run dev        # work on the site at http://localhost:3000
npm run build      # build every page into dist/
npm run preview    # look at the built site
```

## Languages

Hindi is the main language. Every page is in Hindi at its plain address, such as `/about/`, and in English under `/en/`, such as `/en/about/`. The two are linked for Google, and the language button in the header swaps between them. Old `/hi/` addresses redirect to the plain ones (see `vercel.json`).

All page text is in `src/content/`, with the English and Hindi side by side. Hindi text is marked "HINDI COPY".

## Change something

| To change | Edit |
| --- | --- |
| A price | `src/config/prices.ts`, without GST. `null` shows "Ask for price" |
| The wall heights offered | `WALL_HEIGHTS` in `src/config/prices.ts`. The calculator, the price chart and the text all use it |
| The rate of the 10 ft wall | `TALL_WALL` in `src/config/prices.ts`. Lower walls cost the normal rate |
| The GST percent | `GST_PERCENT` in `src/config/prices.ts`. It is added on top of every price, and every total on the site includes it |
| Phone or WhatsApp number | `src/config/contact.ts`. `PHONE_MAIN` comes first everywhere, and every Call button dials it. The homepage shows only that one. WhatsApp has its own line |
| Address, hours, email | `src/config/business.ts` |
| Text of any page, English and Hindi | `src/content/` |
| Menu, footer, form and calculator text | `src/content/strings.ts` |
| Page layout | `src/pages/` |
| Page titles and descriptions, in both languages | `src/routes.ts` |
| Colours and layout | `src/styles/site.css`. It starts with the phone, and adds wider screens at 700, 900 and 1100 px |
| Fonts | `src/styles/fonts.css`. The light font files in `src/assets/fonts/` are made by `scripts/fonts.py` |
| The drawn walls, in the calculator and above the footer | `src/components/Drawings.tsx` |
| Price calculator (the दाम section) | `src/components/DaamCalculator.tsx`, text in `src/content/daam.ts`, districts in `src/config/districts.ts`. The rate comes from `src/config/prices.ts` |

When you edit a page, also change its `updated` date in `src/routes.ts`. The sitemap uses it.

Every page is made for a phone first. After a change to the layout, look at it 320, 390, 768 and 1366 px wide and on a phone held sideways, in both languages.

## Add a page

1. Put its text in `src/content/`, in English and Hindi, and create the page in `src/pages/`.
2. Add it once to `src/routes.ts`, with its Hindi address and both titles. The build writes both language versions, with head tags, breadcrumb and sitemap entries.
3. In links, pass the plain address through `useLocalPath()`, so an English page links to the English page.
4. For a product, also add it to `src/config/productPages.ts`.

Add a city page only for a place with a finished project (see `OWNER-TODO.md`).

## Add a photo

Put WebP copies in `src/assets/images/webp/`, named `name-400.webp`, `name-800.webp` and `name-1200.webp`, each under 150 KB. Then use `<Photo name="name" ... />`.

The photo on the homepage's first screen is the `hero-*.webp` set. Its plain blue sky blends into `--sky` in `src/styles/site.css`, so change both together. `wall-end.webp`, the wall above the footer, is cut from the same photo: one pillar in the middle, made straight so that it repeats.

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
