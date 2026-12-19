# Owner to-do

Facts the website needs from the owner. Nothing on this list is published as a guess.
To restore a removed item, send the fact and the document that supports it.

## Before launch

- [ ] Have a native speaker read the Hindi pages. Hindi is now the main language, so every page is in Hindi at its plain address (`/`, `/about/`, `/contact/` and so on), with the menu, form messages, titles in `src/routes.ts` and the opening hours in `src/config/business.ts`. The text is in `src/content/`, under "HINDI COPY", including the price calculator in `src/content/daam.ts` and the district names in `src/config/districts.ts`.
- [ ] Read the privacy page, `/privacy/`, and confirm it matches how you handle enquiries.
- [ ] Confirm the opening hours in section 4.
- [ ] Which states do you deliver to? Most visitors are expected from Uttar Pradesh, then Bihar, Jharkhand and Madhya Pradesh, and the calculator lists districts in all four. The site itself only says "Uttar Pradesh and nearby areas". If you deliver to all four, the site can say so, and so can your Google listing.
- [ ] Send one test enquiry and check that the email arrives.
- [ ] Give the Google Analytics ID (`VITE_GA_ID`).
- [ ] Set up the enquiry sheet, if wanted (`docs/enquiry-sheet/README.md`).

## Pages not built, and what each one needs

| Page | Needed first |
| --- | --- |
| Varanasi and every other city page | A finished project there: place, length, height, date and photos |
| Uttar Pradesh, Madhya Pradesh and Bihar pages | At least two city pages in that state |
| Projects | Finished projects, with the customer's permission |
| Folding wall | What this product is, and how it differs from the normal boundary wall |
| Decorative panels | Real photos and sizes |
| Fencing poles, paver blocks, pipes, tiles | Whether they are still made |
| Contractors | Spec sheet, bulk terms, and who handles trade orders |
| Dealers | Written dealer terms |
| Quality | Certificates or test reports |
| Guides | Your own numbers, photos and jobs to write from |

## 1. Prices

Confirmed on 18 December 2026: **boundary wall, ₹120 per sq ft, for every height from 5 to 8 ft.** It is live on the product card, the price page, the price calculator and the data Google reads. The other products still show "Ask for price". Prices go in one file, `src/config/prices.ts`.

| Product | Old card | Old calculator | Confirmed price |
| --- | --- | --- | --- |
| RCC Precast Boundary Wall | ₹120 per sq ft | ₹120 per sq ft | ₹120 per sq ft, 5 to 8 ft |
| RCC Compound Wall (now part of the boundary wall page) | ₹120 per sq ft | ₹150 per sq ft | |
| Precast Room Units | ₹120 per unit | ₹25,000 per unit | |
| Folding Compound Wall | ₹120 per sq ft | ₹180 per sq ft | |
| Decorative Wall Panels | ₹120 per sq ft | ₹200 per sq ft | |
| Security Wall Systems (now "Industrial and security wall") | ₹120 per sq ft | ₹220 per sq ft | |

- [ ] What the ₹120 includes: posts, footing, fitting, GST. The site says only that freight, the gate and weak ground are extra.
- [ ] Is the industrial and security wall also ₹120? The calculator's Godown and School examples use the boundary wall rate.
- [ ] Do you make 4 ft walls, or walls above 8 ft? The calculator offers 5 to 8 ft only.
- [ ] Gate prices, if you want them in the calculator.
- [ ] The yard's exact location (see section 4). With it, the calculator can show the distance to each district and warn when it is over 200 km.
- [ ] The price of each other product, and what it includes
- [ ] Delivery charges. The calculator used ₹0 Varanasi, ₹500 Mirzapur, ₹800 Allahabad, ₹1,200 Gorakhpur, ₹1,500 Lucknow and ₹2,000 elsewhere. Removed.
- [ ] Installation charge (was 15%) and urgent delivery charge (was 10%). Removed.

## 2. Claims removed from the site

| Removed claim | Where it was | Needed to restore it |
| --- | --- | --- |
| ISO certified | About, Services, FAQ | Certificate number, issuing body, expiry date |
| ISI standards | FAQ | BIS licence (CM/L) number, or the Indian Standard the design follows |
| "Quality Certification", "Material Certification", "Compliance Checks", "Environmental Compliance", products meet "industry standards" | About, Services, FAQ | The certificates or test reports |
| "Performance Guarantee", "Quality Guaranteed", 10-year structural warranty | Services, FAQ | Written warranty terms |
| 18+ years of experience | Home, About, Services, testimonials | Year wall-making started, and a document that shows it |
| 500+ projects | Home | A number that records support |
| 200+ clients (Home) and 1,000+ clients (testimonials) | Home, testimonials | One number that records support |
| 98% client satisfaction | Testimonials | Use the Google and Justdial ratings instead |
| Load capacity of 500 to 2,000 kg/m² | FAQ | Engineer's calculation or test report |
| Earthquake-resistant, lasts 50+ years, suits all climates | FAQ | Engineer's signed statement |
| Real-time tracking of orders | FAQ | Confirm that it exists |
| Prices include material, manufacturing and basic installation guidance | FAQ | Confirm what the price includes |
| Delivery in 7 to 10 days, or 15 to 20 days for custom products | FAQ | Confirm the real times |
| "Leading manufacturer" | Home, About, footer | Something that shows it |
| "Experienced Engineers", "our engineering team" | About, FAQ | Names and qualifications |
| "Maximum Security", for "critical infrastructure" | Security Wall card | Confirm the specification |
| Annual maintenance contracts and flexible payment terms | FAQ | The written terms |
| Reply within 24 hours | Contact form message | Confirm who replies and how fast |

## 3. Testimonials removed

The whole section is gone, with the customer photos. Are these five people real customers, and did they agree to be named and shown?

- [ ] Sejal Singh, Kumar Construction Ltd.
- [ ] Brijesh Sharma, Sharma Builders
- [ ] Amit Kushwah, Kushwah Infrastructure
- [ ] Dr. Vikash Gupta, Gupta Developers
- [ ] Ramesh Agrawal, Agarwal Constructions

## 4. Still on the site, not yet confirmed

These were on the site before and are still there. Confirm or correct each one. The address was confirmed on 20 December 2026.

- [x] Address confirmed: Rupapur, Khochawa, G T Road, Varanasi.
- [ ] Choose one full wording of the address and use it everywhere. IndiaMART shows "Village Bhadehara, Post Khochawa, Rupapur", so the website and the listings probably describe the same yard. Check "G T Road": the other wording is Kachhwa Road. Do not move the pin on the main Google profile if it already points to the yard, because it holds the reviews.
- [ ] PIN code: 221313 or 221307?
- [ ] Opening hours: Monday to Saturday 9 am to 6 pm, Sunday by appointment. Google shows 7 am to 10 pm daily.
- [ ] Are all the products on the homepage still made? Are fencing poles, paver blocks, pipes or tiles also made?
- [ ] You look at the site and give a quotation, and your own team delivers and fits the wall
- [ ] You work in Uttar Pradesh and nearby areas. What is the farthest district you serve?
- [ ] You can make sizes that are not standard
- [ ] GST registered: the GST number, so it can be shown

## 5. Photos

Two stock photos were removed from the gallery ("Factory Production" and "Compound Wall Installation").
Two captions did not match their photos and were corrected: "Manufacturing Process" showed posts in a brick footing, and "Decorative Panels" showed precast rooms.

- [ ] Real photos of the factory, finished walls and installation, with the place and date of each
- [ ] A photo of a decorative panel. There is none, so the product is listed without one.
- [ ] The photo of the corner wall (`img5.png`) is no longer used, because the Hindi letters on its board are garbled. Please send the original photo.
- [ ] Are the current photos of your own work? Several look computer-generated or heavily retouched.
