# Loop & Lather — Laundry Service Web App

## Files
- `index.html` — page structure and markup
- `style.css` — all styling
- `script.js` — cart logic, form validation, and EmailJS integration

## Running it
Just open `index.html` in a browser — no build step or server required.

## Setting up email confirmations
This app uses [EmailJS](https://www.emailjs.com) to send a booking
notification when a user clicks **Book Now**. To enable it:

1. Create a free EmailJS account.
2. Add an Email Service (e.g. Gmail) and an Email Template with these
   variables: `to_email`, `customer_name`, `customer_email`,
   `customer_phone`, `order_items`, `order_total`.
3. Open `script.js` and fill in the four constants near the top:

   ```js
   const EMAILJS_PUBLIC_KEY  = "YOUR_PUBLIC_KEY";
   const EMAILJS_SERVICE_ID  = "YOUR_SERVICE_ID";
   const EMAILJS_TEMPLATE_ID = "YOUR_TEMPLATE_ID";
   const OWNER_EMAIL          = "your-email@example.com";
   ```

Until these are filled in, the booking flow still works end-to-end
(validation, cart, confirmation message) — it just logs the order to
the browser console instead of emailing it.
