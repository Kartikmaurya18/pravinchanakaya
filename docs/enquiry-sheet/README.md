# Save enquiries in a Google Sheet

The contact form emails each enquiry. With this set up, it also adds a row to a Google Sheet, so nothing is lost if an email goes missing.

## Set it up (about 10 minutes)

1. Sign in to the Google account that should own the enquiries. Create a new Google Sheet.
2. Open **Extensions > Apps Script**. Delete what is there, paste in `Code.gs`, and save.
3. Select **Deploy > New deployment**. Choose the type **Web app**.
4. Set **Execute as** to **Me**, and **Who has access** to **Anyone**. Select **Deploy** and allow access.
5. Copy the web app address. It ends in `/exec`.
6. In Vercel, open **Project Settings > Environment Variables**. Add `VITE_ENQUIRY_SHEET_URL` with that address, then redeploy.
7. Send one test enquiry from the contact page. A row should appear on the **Enquiries** tab.

If you change `Code.gs` later, use **Deploy > Manage deployments > Edit > New version**. This keeps the same address.

## Good to know

- The sheet holds names and phone numbers. Share it only with people who answer enquiries.
- "Anyone" lets the website add rows. It does not let anyone read the sheet.
- The address can be found in the website's code, so someone could send junk rows. If that happens, make a new deployment, replace the address in Vercel, and archive the old deployment.
- The privacy page mentions the sheet automatically once the address is set.
