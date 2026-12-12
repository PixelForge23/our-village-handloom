# Our Village (OV) – Handloom Saree Catalogue

A mobile-friendly, luxury maroon-and-gold handloom saree catalogue website.

## Features
- Home page, collection, story and contact sections
- Search, category filter and price sorting
- Individual product detail pages
- WhatsApp "Contact Now" enquiry links (no cart, checkout or online payments)
- Admin sign-in, add/edit/delete products, mark available/sold out
- Export and import product JSON backups
- Responsive mobile layout

## Run locally
Open `index.html` in a modern browser, or serve this folder with a local web server:
- VS Code: install/use Live Server and open `index.html`
- Python: `python -m http.server 8000`, then visit `http://localhost:8000`

## Admin demo login
- Open `admin.html`
- Demo password: `OVadmin@2026`
- Change `ADMIN_PASSWORD` in `app.js` before sharing the site.

## WhatsApp number
The number is configured in `app.js` as `917288970502` (India country code +91).
Change `WHATSAPP_NUMBER` if the business number changes.

## Important: starter version storage/security
This starter version stores products in the browser's `localStorage`. Product changes are visible on the same browser/device only. They do NOT automatically sync to customers' phones or another admin device. The demo password is visible in frontend JavaScript and is not secure against technical users.

Before launching publicly, connect a real database and image storage (for example Supabase or Firebase), add server-side admin authentication and publish over HTTPS. This is needed so products you add in the admin panel appear to every visitor on every device. Do not store customer-sensitive information in this demo.

## Product images and sample listings
The included products and prices are sample placeholders. Replace them with your actual sarees, accurate product details and photos before publishing. Use only photos you own or have permission to use. The sample external image URLs require an internet connection.


## Product data folder

- `data/products.json` contains the starter catalogue in JSON format.
- On a first visit, the website loads this file into the browser's local storage.
- To publish an updated catalogue to every visitor, edit `data/products.json` and push the change to GitHub.
- Changes made in the demo Admin Dashboard are stored only in that browser; GitHub Pages cannot write changes back to this JSON file. Connect a database and secure server-side admin authentication before using the dashboard for live multi-device inventory.
