# Gifting Gesture — Static E-commerce Website

**Tagline:** A Thoughtful Way to Celebrate.  
**Location:** Nimbahera, Rajasthan, India  
**Contact:** `hello@giftinggesture.in` | WhatsApp / Phone: `9057548892`  
**Live Deployment:** `https://arviind-patidar.github.io/gg/`

Built with semantic HTML5, modular CSS3, and Vanilla JavaScript for static hosting on GitHub Pages (`/gg/`) and Hostinger (`public_html/`).

## Structure

- `index.html` — Homepage with Announcement Bar, Sticky Header, Hero, Shop by Occasion, Wedding Featured Collection, Bulk Gifting Banner, Price-Filtered Bestsellers, Why Choose Gifting Gesture, 4-Step Bulk Process, Brand Craft Benefits, Inspiration Gallery, Newsletter Request, and Footer.
- `wedding-gifts.html`, `return-gifts.html`, `festival-gifts.html`, `personalised-hampers.html`, `corporate-gifting.html` — Category pages with keyword search, 7-category filter, price-bracket filter, and sorting.
- `product.html` — Dynamic Product Detail Page (`?slug=...`) with multi-photo gallery, standard contents, packaging details, optional personalisation fields, quantity selector, Add to Cart, Buy Now, WhatsApp Enquiry, Bulk Enquiry, and Nimbahera/Chittorgarh/India pincode check.
- `cart.html` & `checkout.html` — `localStorage`-backed shopping bag and checkout form with transparent WhatsApp order-request workflow (Razorpay backend integration pending).
- `bulk-order.html` — Bulk Order Enquiry form (supporting 1–9 individual, 10–49 small quantity, and 50+ customised bulk enquiries) that formats and opens WhatsApp (`9057548892`).
- `about.html`, `contact.html`, `privacy-policy.html`, `shipping-policy.html`, `return-refund-policy.html`, `terms-conditions.html`, `404.html`.
- `js/config.js` — Centralised business config, WhatsApp number, email, and delivery prefixes.
- `js/products.js` — Centralised product catalogue (`PRODUCTS`, `CATEGORIES`, `OCCASIONS`, `PRICE_BRACKETS`).

## Pending Backend Integrations

1. **Payment Gateway:** Connect `/api/create-razorpay-order` and server-side signature verification for Razorpay in `checkout.html`.
2. **Enquiry / Newsletter Backend:** Connect `/api/bulk-enquiry`, contact form, and newsletter form to a server/CRM/email webhook if automated server storage is desired beyond WhatsApp/Email client handoff.
