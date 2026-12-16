# Gifting Gesture — Static E-commerce Website

**Tagline:** A Thoughtful Way to Celebrate.

Built with semantic HTML5, CSS3, and Vanilla JavaScript for zero-dependency static deployment (Hostinger `public_html/` ready).

## Structure

- `index.html` — 13-section editorial homepage (Announcement Bar, Sticky Header, Hero, Shop by Occasion, Wedding Featured Collection, Bulk Gifting Banner, Price-Filtered Bestsellers, Why Gifting Gesture, 4-Step Bulk Process, Sample Demo Testimonials Carousel, Instagram Gallery, Newsletter, Footer).
- `wedding-gifts.html`, `return-gifts.html`, `festival-gifts.html`, `personalised-hampers.html`, `corporate-gifting.html` — Filterable & sortable category pages.
- `product.html` — Dynamic Product Detail Page (`?slug=...`) with multi-photo gallery, contents, packaging info, personalisation fields, quantity stepper, Bengaluru/Karnataka PIN code check, and bulk enquiry link.
- `cart.html` & `checkout.html` — `localStorage`-backed shopping bag and checkout form ready for Razorpay backend integration (no fake payment processing).
- `bulk-order.html` — 10-field Bulk Order Enquiry form with validation, confirmation reference, and prefilled WhatsApp continuation.
- `about.html`, `contact.html`, `privacy-policy.html`, `shipping-policy.html`, `return-refund-policy.html`, `terms-conditions.html`, `404.html`.
- `js/config.js` — Central configuration for WhatsApp number, studio address, Razorpay placeholders, and Karnataka PIN prefixes.
- `js/products.js` — Central data-driven catalogue (`PRODUCTS`, `OCCASIONS`, `PRICE_BRACKETS`, `TESTIMONIALS`).

## Pre-Launch Checklist (Before Going Live on Hostinger)

1. **WhatsApp Number & Contact Details:** Update `whatsappNumber`, `whatsappDisplay`, `supportEmail`, `studioAddress`, and `instagramUrl` in `js/config.js` and footer links.
2. **Domain Canonicals:** Replace `https://www.giftinggesture.in` in `<link rel="canonical">`, Open Graph tags, `sitemap.xml`, and `robots.txt` with your live domain.
3. **Payment Gateway:** Connect `/api/create-razorpay-order` and live Razorpay `key_id` in `js/config.js` + `checkout.html` when backend order creation is ready.
4. **Bulk & Newsletter Endpoints:** Connect `bulk-order.html`, `contact.html`, and the homepage newsletter form to your backend/CRM/email webhook.
5. **Testimonials & Photos:** Replace sample demo placeholder testimonials in `js/products.js` with verified customer reviews and replace demonstration product shots in `assets/images/` as new photography is shot.
6. **Deploy:** Upload the entire folder contents into Hostinger `public_html/`.
