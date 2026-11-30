VELVÉ Coffee & Bakery

Files:
- index.html: product menu and sliders
- style.css: shared design and responsive layout
- script.js: price/size sliders and persistent demo cart
- checkout.html: customer details and order summary
- checkout.js: checkout validation and WhatsApp message generation
- images/: local SVG illustrations

SETUP:
1. Extract the ZIP and keep all files/folders together.
2. Open checkout.js in a text editor.
3. Replace REPLACE_WITH_YOUR_WHATSAPP_NUMBER with the shop WhatsApp
   number in international format, digits only (no +, spaces or dashes).
   For an Egyptian number, use country code 20 followed by the number.
4. Open index.html in a modern browser.
5. Add products, open Checkout, fill in the form, and submit.
6. WhatsApp opens with the order message. The customer must press Send.

Notes:
- Prices are sample values; update them in script.js.
- Cart contents are stored in the browser using localStorage.
- This is a front-end ordering flow, not a payment gateway or order database.
- Test on the same browser/device for the cart to carry over from menu to checkout.
