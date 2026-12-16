/**
 * Gifting Gesture — Page-Specific Controllers
 */
document.addEventListener('DOMContentLoaded', () => {
  const UI = window.GIFTING_UI;
  const DATA = window.GIFTING_DATA;
  const STORE = window.GIFTING_STORE;
  const CONFIG = window.GIFTING_CONFIG;

  UI.init();

  const page = document.body.dataset.page || '';

  // ------------------------------------------------------------------------
  // 1. HOMEPAGE
  // ------------------------------------------------------------------------
  if (page === 'home') {
    // Section 4: Shop by Occasion
    const occasionsEl = document.getElementById('home-occasions-grid');
    if (occasionsEl) {
      occasionsEl.innerHTML = DATA.OCCASIONS.map(
        (occ) => `
        <article class="occasion-card">
          <div class="occasion-card__media">
            <a href="${UI.escapeHtml(occ.href)}">
              <img class="occasion-card__img" src="${UI.escapeHtml(occ.image)}" alt="${UI.escapeHtml(occ.alt)}" width="640" height="800" loading="lazy">
            </a>
          </div>
          <div class="occasion-card__body">
            <span class="product-card__category">${UI.escapeHtml(occ.subtitle)}</span>
            <h3 class="occasion-card__title">${UI.escapeHtml(occ.title)}</h3>
            <a href="${UI.escapeHtml(occ.href)}" class="occasion-card__link">
              Shop Now <span aria-hidden="true">→</span>
            </a>
          </div>
        </article>`
      ).join('');
    }

    // Section 5: Wedding Gifting – Featured Collection (6 cards)
    const weddingFeaturedEl = document.getElementById('home-wedding-featured');
    if (weddingFeaturedEl) {
      const weddingProducts = DATA.PRODUCTS.filter((p) => p.featuredWedding).slice(0, 6);
      weddingFeaturedEl.innerHTML = weddingProducts.map((p) => UI.renderProductCard(p)).join('');
    }

    // Section 7: Bestsellers with Price Bracket Filtering
    const bestsellersGrid = document.getElementById('home-bestsellers-grid');
    const priceFiltersEl = document.getElementById('home-price-filters');
    if (bestsellersGrid && priceFiltersEl) {
      let activeBracket = 'all';

      const renderBestsellers = () => {
        let items = DATA.filterProducts({ priceBracket: activeBracket });
        if (activeBracket === 'all') {
          items = items.filter((p) => p.bestseller).slice(0, 8);
        } else {
          items = items.slice(0, 8);
        }
        if (!items.length) {
          bestsellersGrid.innerHTML = `<div class="notice notice--info" style="grid-column: 1 / -1;">No hampers in this bracket right now. <a href="bulk-order.html" class="text-link">Request a custom curation →</a></div>`;
          return;
        }
        bestsellersGrid.innerHTML = items.map((p) => UI.renderProductCard(p)).join('');
      };

      priceFiltersEl.innerHTML = DATA.PRICE_BRACKETS.map(
        (b) => `
        <button type="button" class="filter-pill" data-bracket="${b.id}" aria-pressed="${b.id === activeBracket ? 'true' : 'false'}">
          ${UI.escapeHtml(b.label)}
        </button>`
      ).join('');

      priceFiltersEl.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-bracket]');
        if (!btn) return;
        activeBracket = btn.dataset.bracket;
        priceFiltersEl.querySelectorAll('.filter-pill').forEach((pill) => {
          pill.setAttribute('aria-pressed', pill === btn ? 'true' : 'false');
        });
        renderBestsellers();
      });

      renderBestsellers();
    }

    // Section 10: Customer Testimonials Carousel (Sample Demo Content)
    const carousel = document.getElementById('testimonial-carousel');
    if (carousel) {
      const track = carousel.querySelector('.carousel-track');
      const markersNav = carousel.querySelector('.carousel-markers');
      const statusEl = carousel.querySelector('[role="status"]');
      const prevBtn = carousel.querySelector('[data-direction="previous"]');
      const nextBtn = carousel.querySelector('[data-direction="next"]');

      track.innerHTML = DATA.TESTIMONIALS.map(
        (t, idx) => `
        <article class="testimonial-slide" role="group" aria-roledescription="slide" aria-label="${idx + 1} of ${DATA.TESTIMONIALS.length}" data-marker-name="Go to sample testimonial ${idx + 1}">
          <span class="testimonial-slide__tag">${UI.escapeHtml(t.tag)}</span>
          <blockquote class="testimonial-slide__quote">${UI.escapeHtml(t.quote)}</blockquote>
          <p class="testimonial-slide__author">${UI.escapeHtml(t.author)}</p>
        </article>`
      ).join('');

      const slides = [...track.children];
      markersNav.innerHTML = slides
        .map(
          (slide, idx) => `
        <button type="button" class="carousel-marker" data-slide-index="${idx}" aria-label="${UI.escapeHtml(slide.dataset.markerName)}" ${idx === 0 ? 'aria-current="true"' : ''}></button>`
        )
        .join('');

      const markers = [...markersNav.querySelectorAll('button')];
      let currentIndex = 0;

      const goToSlide = (idx, announce = true) => {
        currentIndex = (idx + slides.length) % slides.length;
        const target = slides[currentIndex];
        track.scrollTo({ left: target.offsetLeft, behavior: 'auto' });
        markers.forEach((m, i) => m.setAttribute('aria-current', i === currentIndex ? 'true' : 'false'));
        if (announce && statusEl) {
          statusEl.textContent = `Showing sample testimonial ${currentIndex + 1} of ${slides.length}`;
        }
      };

      prevBtn?.addEventListener('click', () => goToSlide(currentIndex - 1));
      nextBtn?.addEventListener('click', () => goToSlide(currentIndex + 1));
      markersNav.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-slide-index]');
        if (btn) goToSlide(Number(btn.dataset.slideIndex));
      });

      const syncOnSettle = () => {
        let closest = 0;
        let minDiff = Infinity;
        slides.forEach((s, idx) => {
          const diff = Math.abs(s.offsetLeft - track.scrollLeft);
          if (diff < minDiff) {
            minDiff = diff;
            closest = idx;
          }
        });
        currentIndex = closest;
        markers.forEach((m, i) => m.setAttribute('aria-current', i === currentIndex ? 'true' : 'false'));
      };

      if ('onscrollend' in window) {
        track.addEventListener('scrollend', syncOnSettle);
      } else {
        let timer;
        track.addEventListener('scroll', () => {
          clearTimeout(timer);
          timer = setTimeout(syncOnSettle, 120);
        });
      }
    }

    // Section 12: Newsletter Form
    const nlForm = document.getElementById('newsletter-form');
    const nlStatus = document.getElementById('newsletter-status');
    nlForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!UI.validateForm(nlForm)) return;
      const email = document.getElementById('nl-email').value.trim();
      nlStatus.hidden = false;
      nlStatus.innerHTML = `Thank you! <strong>${UI.escapeHtml(email)}</strong> has been noted for festive launch previews (frontend demo — connect to your email marketing provider before launch).`;
      nlForm.reset();
    });
  }

  // ------------------------------------------------------------------------
  // 2. COLLECTION PAGES (Wedding, Return, Festival, Personalised, Corporate)
  // ------------------------------------------------------------------------
  if (page === 'collection') {
    const grid = document.getElementById('collection-grid');
    const countEl = document.getElementById('collection-count');
    const category = document.body.dataset.category || 'all';
    const priceSelect = document.getElementById('filter-price');
    const sortSelect = document.getElementById('filter-sort');
    const searchInput = document.getElementById('collection-search');
    const subFilterBtns = document.querySelectorAll('[data-subcategory]');

    let activeSub = '';

    const renderCollection = () => {
      const items = DATA.filterProducts({
        category,
        priceBracket: priceSelect ? priceSelect.value : 'all',
        search: searchInput ? searchInput.value : '',
        sort: sortSelect ? sortSelect.value : 'featured',
        subcategory: activeSub
      });

      if (countEl) {
        countEl.textContent = `${items.length} curated ${items.length === 1 ? 'hamper' : 'hampers'}`;
      }

      if (!items.length) {
        grid.innerHTML = `
          <div class="notice notice--info" style="grid-column: 1 / -1;">
            No hampers matched your selected filters. Try resetting filters or <a href="bulk-order.html" class="text-link">request a bespoke hamper quote →</a>
          </div>
        `;
        return;
      }

      grid.innerHTML = items.map((p) => UI.renderProductCard(p, { showBulkHint: category === 'return-gifts' || category === 'corporate-gifting' })).join('');
    };

    priceSelect?.addEventListener('change', renderCollection);
    sortSelect?.addEventListener('change', renderCollection);
    searchInput?.addEventListener('input', renderCollection);

    subFilterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeSub = btn.dataset.subcategory || '';
        subFilterBtns.forEach((b) => b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'));
        renderCollection();
      });
    });

    // Support #diwali or #rakhi hash anchors on Festival Gifts page
    if (window.location.hash === '#rakhi') {
      const rakhiBtn = document.querySelector('[data-subcategory="Rakhi"]');
      rakhiBtn?.click();
    } else if (window.location.hash === '#diwali') {
      const diwaliBtn = document.querySelector('[data-subcategory="Festival"]');
      diwaliBtn?.click();
    } else {
      renderCollection();
    }
  }

  // ------------------------------------------------------------------------
  // 3. PRODUCT DETAIL PAGE
  // ------------------------------------------------------------------------
  if (page === 'product') {
    const slug = new URLSearchParams(window.location.search).get('slug');
    const product = DATA.getProductBySlug(slug) || DATA.PRODUCTS[0];

    // Dynamic SEO title, meta & Product JSON-LD
    document.title = `${product.name} (${DATA.formatINR(product.price)}) | Gifting Gesture`;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', `${product.name} — ${product.shortDesc} Shop individual or bulk orders in Bengaluru & Karnataka.`);
    const bcCurrent = document.getElementById('pdp-breadcrumb-name');
    if (bcCurrent) bcCurrent.textContent = product.name;

    const ldScript = document.getElementById('pdp-jsonld');
    if (ldScript) {
      ldScript.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: product.name,
        image: product.images.map((i) => `${CONFIG.domainPlaceholder}/${i.src}`),
        description: product.description,
        brand: { '@type': 'Brand', name: CONFIG.brandName },
        offers: {
          '@type': 'Offer',
          priceCurrency: 'INR',
          price: String(product.price),
          availability: 'https://schema.org/InStock',
          url: `${CONFIG.domainPlaceholder}/product.html?slug=${product.slug}`
        }
      });
    }

    const root = document.getElementById('pdp-root');
    if (root) {
      const wishlisted = STORE.isWishlisted(product.id);
      root.innerHTML = `
        <div class="pdp-layout">
          <div class="pdp-gallery">
            <div class="pdp-main-media">
              <img id="pdp-main-img" src="${UI.escapeHtml(product.images[0].src)}" alt="${UI.escapeHtml(product.images[0].alt)}" width="760" height="760" fetchpriority="high">
            </div>
            <div class="pdp-thumbs" role="group" aria-label="Product gallery thumbnails">
              ${product.images
                .map(
                  (img, idx) => `
                <button type="button" class="pdp-thumb" data-thumb-index="${idx}" aria-label="View photo ${idx + 1}" aria-current="${idx === 0 ? 'true' : 'false'}">
                  <img src="${UI.escapeHtml(img.src)}" alt="${UI.escapeHtml(img.alt)}" width="240" height="240">
                </button>`
                )
                .join('')}
            </div>
          </div>

          <div class="pdp-info">
            <div style="display: flex; flex-wrap: wrap; gap: 0.5rem; align-items: center;">
              <span class="badge badge--sage">${UI.escapeHtml(product.category)}</span>
              ${product.personalisable ? '<span class="badge badge--gold">Customisable</span>' : ''}
            </div>
            <h1 style="font-size: var(--text-3xl);">${UI.escapeHtml(product.name)}</h1>
            <p class="pdp-price">${DATA.formatINR(product.price)} <span class="field__hint" style="font-family: var(--font-sans); font-weight: 400;">(Inclusive of curated presentation box)</span></p>
            <p style="color: var(--charcoal-soft);">${UI.escapeHtml(product.description)}</p>

            <div class="pdp-box">
              <strong>What&rsquo;s Included in This Hamper</strong>
              <ul class="pdp-included-list">
                ${product.included.map((item) => `<li><span aria-hidden="true">✓</span><span>${UI.escapeHtml(item)}</span></li>`).join('')}
              </ul>
            </div>

            <div class="pdp-box">
              <strong>Packaging &amp; Presentation</strong>
              <p class="field__hint" style="margin-block-start: 0.3rem;">${UI.escapeHtml(product.packaging)}</p>
              <p class="field__hint" style="margin-block-start: 0.35rem;"><strong>Bulk Availability:</strong> ${UI.escapeHtml(product.bulkNote)}</p>
            </div>

            <form id="pdp-order-form" class="form-grid" novalidate>
              ${
                product.personalisable
                  ? `<fieldset class="form-fieldset">
                      <legend>Personalisation Details (Optional)</legend>
                      <div class="form-grid" style="margin-block-start: 0.5rem;">
                        <div class="form-grid form-grid--2">
                          <div class="field">
                            <label for="pdp-names" class="field__label">Name or Couple Names</label>
                            <input type="text" id="pdp-names" class="field__control" placeholder="e.g. Aarav &amp; Diya">
                          </div>
                          <div class="field">
                            <label for="pdp-occasion" class="field__label">Occasion</label>
                            <select id="pdp-occasion" class="field__control">
                              <option value="">Select occasion</option>
                              <option value="Wedding Return Gift">Wedding Return Gift</option>
                              <option value="Engagement / Haldi / Mehendi">Engagement / Haldi / Mehendi</option>
                              <option value="Diwali / Festival">Diwali / Festival</option>
                              <option value="Birthday / Anniversary">Birthday / Anniversary</option>
                              <option value="Corporate Gifting">Corporate Gifting</option>
                            </select>
                          </div>
                        </div>
                        <div class="field">
                          <label for="pdp-color" class="field__label">Preferred Packaging Colour</label>
                          <select id="pdp-color" class="field__control">
                            ${DATA.PACKAGING_COLORS.map((c) => `<option value="${UI.escapeHtml(c)}">${UI.escapeHtml(c)}</option>`).join('')}
                          </select>
                        </div>
                        <div class="field">
                          <label for="pdp-message" class="field__label">Custom Message for Card / Tag</label>
                          <textarea id="pdp-message" class="field__control" rows="2" placeholder="e.g. Thank you for blessing our new beginning."></textarea>
                        </div>
                      </div>
                    </fieldset>`
                  : ''
              }

              <div style="display: flex; flex-wrap: wrap; align-items: center; gap: 1rem;">
                <div>
                  <span class="field__label" style="display: block; margin-block-end: 0.3rem;">Quantity</span>
                  <div class="qty-stepper">
                    <button type="button" id="pdp-qty-dec" aria-label="Decrease quantity">−</button>
                    <input type="number" id="pdp-qty" value="1" min="1" max="500" aria-label="Product quantity">
                    <button type="button" id="pdp-qty-inc" aria-label="Increase quantity">+</button>
                  </div>
                </div>
                <div style="flex: 1 1 220px; display: flex; flex-wrap: wrap; gap: 0.65rem; padding-block-start: 1.35rem;">
                  <button type="submit" class="btn btn--primary" style="flex: 1 1 160px;">Add to Cart</button>
                  <button type="button" id="pdp-buy-now" class="btn btn--terracotta" style="flex: 1 1 140px;">Buy Now</button>
                  <button type="button" class="btn btn--secondary" data-wish-id="${UI.escapeHtml(product.id)}" aria-pressed="${wishlisted ? 'true' : 'false'}" aria-label="Save to wishlist">
                    ${wishlisted ? 'Saved' : 'Wishlist'}
                  </button>
                </div>
              </div>
            </form>

            <!-- Delivery Pincode Check -->
            <div class="pdp-box">
              <label for="pdp-pincode" class="field__label">Check Delivery in Bengaluru &amp; Karnataka</label>
              <div style="display: flex; flex-wrap: wrap; gap: 0.55rem; margin-block-start: 0.45rem;">
                <input type="text" id="pdp-pincode" class="field__control" style="flex: 1 1 180px;" inputmode="numeric" maxlength="6" placeholder="Enter 6-digit PIN (e.g. 560038)">
                <button type="button" id="pdp-pin-check" class="btn btn--secondary">Check</button>
              </div>
              <p id="pdp-pin-result" class="field__hint" style="margin-block-start: 0.45rem;" aria-live="polite">
                Primary service across Bengaluru (560xxx) and cities in Karnataka (Mysuru, Mangaluru, Hubballi).
              </p>
            </div>

            <!-- Bulk Enquiry CTA -->
            <div class="notice notice--info" style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 0.75rem;">
              <div>
                <strong>Ordering for a wedding or event (${product.bulkMinQty}+ hampers)?</strong>
                <div class="field__hint">Get volume pricing, sample previews, and custom sleeves.</div>
              </div>
              <a href="bulk-order.html?product=${encodeURIComponent(product.slug)}" class="btn btn--primary btn--sm">Bulk Order Enquiry</a>
            </div>
          </div>
        </div>
      `;

      // Gallery thumbnail switch
      const mainImg = document.getElementById('pdp-main-img');
      const thumbs = root.querySelectorAll('.pdp-thumb');
      thumbs.forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.dataset.thumbIndex);
          const photo = product.images[idx];
          if (!photo) return;
          mainImg.src = photo.src;
          mainImg.alt = photo.alt;
          thumbs.forEach((b) => b.setAttribute('aria-current', b === btn ? 'true' : 'false'));
        });
      });

      // Quantity stepper
      const qtyInput = document.getElementById('pdp-qty');
      document.getElementById('pdp-qty-dec')?.addEventListener('click', () => {
        qtyInput.value = String(Math.max(1, Number(qtyInput.value || 1) - 1));
      });
      document.getElementById('pdp-qty-inc')?.addEventListener('click', () => {
        qtyInput.value = String(Math.min(500, Number(qtyInput.value || 1) + 1));
      });

      const collectPersonalisation = () => ({
        names: document.getElementById('pdp-names')?.value || '',
        occasion: document.getElementById('pdp-occasion')?.value || '',
        color: document.getElementById('pdp-color')?.value || '',
        message: document.getElementById('pdp-message')?.value || ''
      });

      document.getElementById('pdp-order-form')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const qty = Math.max(1, Number(qtyInput.value || 1));
        STORE.addToCart(product.id, qty, collectPersonalisation());
        UI.showToast(`Added ${qty} × ${product.name} to your bag.`);
      });

      document.getElementById('pdp-buy-now')?.addEventListener('click', () => {
        const qty = Math.max(1, Number(qtyInput.value || 1));
        STORE.addToCart(product.id, qty, collectPersonalisation());
        window.location.href = 'checkout.html';
      });

      // Pincode checker
      document.getElementById('pdp-pin-check')?.addEventListener('click', () => {
        const pin = (document.getElementById('pdp-pincode').value || '').trim();
        const result = document.getElementById('pdp-pin-result');
        if (!/^\d{6}$/.test(pin)) {
          result.style.color = 'var(--status-error)';
          result.textContent = 'Please enter a valid 6-digit Indian PIN code (for example, 560038).';
          return;
        }
        result.style.color = 'var(--status-success)';
        if (pin.startsWith(CONFIG.serviceableRegions.bengaluruPrefix)) {
          result.textContent = `PIN ${pin} (Bengaluru): Eligible for studio dispatch within 1–2 business days. Same-day courier slots available for non-personalised stock.`;
        } else if (CONFIG.serviceableRegions.karnatakaPrefixes.some((p) => pin.startsWith(p))) {
          result.textContent = `PIN ${pin} (Karnataka): Deliverable in 2–4 business days via insured surface/express courier.`;
        } else {
          result.style.color = 'var(--status-info)';
          result.textContent = `PIN ${pin} (Pan-India): Deliverable in 4–6 business days. For bulk venue deliveries outside Karnataka, chat with our WhatsApp concierge.`;
        }
      });
    }

    // Related products
    const relatedEl = document.getElementById('pdp-related');
    if (relatedEl) {
      const related = DATA.PRODUCTS.filter((p) => p.id !== product.id && p.categories.some((c) => product.categories.includes(c))).slice(0, 4);
      relatedEl.innerHTML = related.map((p) => UI.renderProductCard(p)).join('');
    }
  }

  // ------------------------------------------------------------------------
  // 4. SHOPPING CART PAGE
  // ------------------------------------------------------------------------
  if (page === 'cart') {
    const listEl = document.getElementById('cart-items-list');
    const summaryEl = document.getElementById('cart-summary-box');

    const renderCartPage = () => {
      const cart = STORE.getCart();
      if (!cart.length) {
        listEl.innerHTML = `
          <div class="prose-card" style="text-align: center; justify-items: center;">
            <h2>Your shopping bag is empty</h2>
            <p>Explore our curated wedding return gifts starting at ₹249, festive hampers, and personalised gift boxes.</p>
            <div style="display: flex; flex-wrap: wrap; gap: 0.75rem;">
              <a href="wedding-gifts.html" class="btn btn--primary">Explore Wedding Gifts</a>
              <a href="return-gifts.html" class="btn btn--secondary">Browse Return Gifts</a>
            </div>
          </div>
        `;
        summaryEl.innerHTML = `
          <h2>Order Summary</h2>
          <p class="field__hint">Add hampers to see subtotal, Bengaluru delivery estimates, and checkout options.</p>
          <a href="bulk-order.html" class="btn btn--secondary btn--full">Looking for 25+ Bulk Hampers?</a>
        `;
        return;
      }

      const subtotal = STORE.getCartSubtotal();
      const totalQty = STORE.getCartCount();
      const shipping = subtotal >= CONFIG.serviceableRegions.freeShippingThreshold ? 0 : CONFIG.serviceableRegions.standardShippingFee;

      listEl.innerHTML = `
        ${
          totalQty >= 10
            ? `<div class="notice notice--info" style="margin-block-end: 1rem;">
                Ordering <strong>${totalQty} hampers</strong>? You may qualify for wedding or corporate bulk slab pricing. <a href="bulk-order.html" class="text-link">Request a Bulk Quote →</a>
              </div>`
            : ''
        }
        <div style="display: grid; gap: 1rem;">
          ${cart
            .map(
              (item) => `
            <div class="cart-item" style="grid-template-columns: 104px 1fr;">
              <img class="cart-item__img" style="inline-size: 104px; block-size: 104px;" src="${UI.escapeHtml(item.image)}" alt="${UI.escapeHtml(item.name)}" width="104" height="104">
              <div style="display: grid; gap: 0.4rem;">
                <div style="display: flex; flex-wrap: wrap; justify-content: space-between; gap: 0.5rem;">
                  <a href="product.html?slug=${encodeURIComponent(item.slug)}" style="font-family: var(--font-serif); font-size: 1.15rem;">${UI.escapeHtml(item.name)}</a>
                  <strong>${DATA.formatINR(item.price * item.quantity)}</strong>
                </div>
                <span class="field__hint">${DATA.formatINR(item.price)} per hamper</span>
                ${
                  item.personalisation
                    ? `<div class="pdp-box" style="padding: 0.55rem 0.85rem; font-size: 0.8125rem;">
                        <strong>Personalisation:</strong>
                        ${[
                          item.personalisation.names && `Names: ${item.personalisation.names}`,
                          item.personalisation.occasion && `Occasion: ${item.personalisation.occasion}`,
                          item.personalisation.color && `Packaging: ${item.personalisation.color}`,
                          item.personalisation.message && `Message: "${item.personalisation.message}"`
                        ]
                          .filter(Boolean)
                          .map(UI.escapeHtml)
                          .join(' · ')}
                      </div>`
                    : ''
                }
                <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0.75rem; margin-block-start: 0.25rem;">
                  <div class="qty-stepper">
                    <button type="button" data-cart-dec="${UI.escapeHtml(item.lineKey)}" aria-label="Decrease quantity">−</button>
                    <input type="text" value="${item.quantity}" aria-label="Quantity for ${UI.escapeHtml(item.name)}" readonly>
                    <button type="button" data-cart-inc="${UI.escapeHtml(item.lineKey)}" aria-label="Increase quantity">+</button>
                  </div>
                  <button type="button" class="text-link" data-cart-rem="${UI.escapeHtml(item.lineKey)}">Remove</button>
                </div>
              </div>
            </div>`
            )
            .join('')}
        </div>
      `;

      summaryEl.innerHTML = `
        <h2 style="font-size: 1.35rem;">Order Summary</h2>
        <div class="summary-row"><span>Items (${totalQty})</span><span>${DATA.formatINR(subtotal)}</span></div>
        <div class="summary-row"><span>Estimated Karnataka Shipping</span><span>${shipping === 0 ? 'Free' : DATA.formatINR(shipping)}</span></div>
        <div class="summary-row summary-row--total"><span>Estimated Total</span><span>${DATA.formatINR(subtotal + shipping)}</span></div>
        <p class="field__hint">Free delivery on orders above ${DATA.formatINR(CONFIG.serviceableRegions.freeShippingThreshold)}.</p>
        <a href="checkout.html" class="btn btn--primary btn--full">Proceed to Checkout</a>
        <a href="bulk-order.html" class="btn btn--secondary btn--full">Switch to Bulk Enquiry</a>
      `;
    };

    listEl?.addEventListener('click', (e) => {
      const dec = e.target.closest('[data-cart-dec]');
      const inc = e.target.closest('[data-cart-inc]');
      const rem = e.target.closest('[data-cart-rem]');
      if (dec) {
        const item = STORE.getCart().find((i) => i.lineKey === dec.dataset.cartDec);
        if (item) STORE.updateCartQty(item.lineKey, item.quantity - 1);
      } else if (inc) {
        const item = STORE.getCart().find((i) => i.lineKey === inc.dataset.cartInc);
        if (item) STORE.updateCartQty(item.lineKey, item.quantity + 1);
      } else if (rem) {
        STORE.removeCartItem(rem.dataset.cartRem);
        UI.showToast('Item removed from bag.');
      }
    });

    document.addEventListener('gg:cart-updated', renderCartPage);
    renderCartPage();
  }

  // ------------------------------------------------------------------------
  // 5. CHECKOUT PAGE (Honest Payment Integration Readiness, No Fake Processing)
  // ------------------------------------------------------------------------
  if (page === 'checkout') {
    const summaryEl = document.getElementById('checkout-summary');
    const form = document.getElementById('checkout-form');
    const resultEl = document.getElementById('checkout-result');

    const renderSummary = () => {
      const cart = STORE.getCart();
      if (!cart.length) {
        summaryEl.innerHTML = `
          <h2 style="font-size: 1.35rem;">Order Summary</h2>
          <p class="field__hint">Your shopping bag is currently empty.</p>
          <a href="wedding-gifts.html" class="btn btn--primary btn--full">Add Hampers First</a>
        `;
        return;
      }
      const subtotal = STORE.getCartSubtotal();
      const shipping = subtotal >= CONFIG.serviceableRegions.freeShippingThreshold ? 0 : CONFIG.serviceableRegions.standardShippingFee;
      summaryEl.innerHTML = `
        <h2 style="font-size: 1.35rem;">Order Summary</h2>
        <ul style="display: grid; gap: 0.65rem;">
          ${cart
            .map(
              (item) => `
            <li class="summary-row">
              <span>${UI.escapeHtml(item.name)} &times; ${item.quantity}</span>
              <strong>${DATA.formatINR(item.price * item.quantity)}</strong>
            </li>`
            )
            .join('')}
        </ul>
        <div class="summary-row"><span>Subtotal</span><span>${DATA.formatINR(subtotal)}</span></div>
        <div class="summary-row"><span>Shipping (Karnataka Standard)</span><span>${shipping === 0 ? 'Free' : DATA.formatINR(shipping)}</span></div>
        <div class="summary-row summary-row--total"><span>Payable Total</span><span>${DATA.formatINR(subtotal + shipping)}</span></div>
      `;
    };

    renderSummary();
    document.addEventListener('gg:cart-updated', renderSummary);

    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!STORE.getCart().length) {
        UI.showToast('Please add at least one hamper to your bag before submitting.');
        return;
      }
      if (!UI.validateForm(form)) return;

      const fd = new FormData(form);
      const cart = STORE.getCart();
      const subtotal = STORE.getCartSubtotal();
      const shipping = subtotal >= CONFIG.serviceableRegions.freeShippingThreshold ? 0 : CONFIG.serviceableRegions.standardShippingFee;
      const total = subtotal + shipping;

      const saved = STORE.saveOrderDraft({
        customerName: fd.get('name'),
        phone: fd.get('phone'),
        email: fd.get('email'),
        city: fd.get('city'),
        pincode: fd.get('pincode'),
        itemCount: STORE.getCartCount(),
        total
      });

      const itemsText = cart.map((i) => `• ${i.name} x ${i.quantity} (${DATA.formatINR(i.price * i.quantity)})`).join('\n');
      const waMsg = [
        `Hello Gifting Gesture, I would like to confirm Order Request ${saved.referenceId}:`,
        itemsText,
        `Estimated Total: ${DATA.formatINR(total)}`,
        `Customer: ${fd.get('name')} (${fd.get('phone')})`,
        `Delivery: ${fd.get('address')}, ${fd.get('city')} - ${fd.get('pincode')}`
      ].join('\n');

      resultEl.hidden = false;
      resultEl.innerHTML = `
        <div class="notice notice--info" style="display: grid; gap: 0.75rem;">
          <h2 style="font-size: 1.25rem;">Order Request Saved (${UI.escapeHtml(saved.referenceId)})</h2>
          <p><strong>No online payment has been charged.</strong> Live Razorpay / UPI payment processing requires connecting your backend order endpoint (<code>${UI.escapeHtml(CONFIG.paymentGateway.orderEndpointPlaceholder)}</code>) and live merchant keys.</p>
          <p>You can send this verified order summary directly to our Bengaluru concierge on WhatsApp to complete payment &amp; dispatch:</p>
          <div style="display: flex; flex-wrap: wrap; gap: 0.65rem;">
            <a href="${UI.buildWhatsAppUrl(waMsg)}" target="_blank" rel="noopener noreferrer" class="btn btn--primary">Send Order via WhatsApp ↗</a>
            <a href="index.html" class="btn btn--secondary">Return Home</a>
          </div>
        </div>
      `;
      resultEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  }

  // ------------------------------------------------------------------------
  // 6. BULK ORDER ENQUIRY PAGE
  // ------------------------------------------------------------------------
  if (page === 'bulk') {
    const form = document.getElementById('bulk-enquiry-form');
    const resultEl = document.getElementById('bulk-enquiry-result');
    const productParam = new URLSearchParams(window.location.search).get('product');
    const msgField = document.getElementById('bulk-message');

    if (productParam && msgField && !msgField.value) {
      const prod = DATA.getProductBySlug(productParam);
      if (prod) {
        msgField.value = `Interested in bulk pricing for: ${prod.name} (${DATA.formatINR(prod.price)}).`;
      }
    }

    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!UI.validateForm(form)) return;

      const fd = new FormData(form);
      const payload = Object.fromEntries(fd.entries());
      const saved = STORE.saveBulkEnquiry(payload);

      const waMsg = [
        `Hello Gifting Gesture, Bulk Order Enquiry (${saved.referenceId}):`,
        `Name: ${payload.customerName}`,
        `Mobile: ${payload.mobile}`,
        `Email: ${payload.email}`,
        `Occasion: ${payload.occasion}`,
        `Expected Quantity: ${payload.quantity} hampers`,
        `Budget Per Hamper: ${payload.budget}`,
        `Preferred Delivery Date: ${payload.deliveryDate}`,
        `Delivery City: ${payload.city}`,
        `Personalisation: ${payload.personalisation}`,
        payload.message ? `Notes: ${payload.message}` : ''
      ]
        .filter(Boolean)
        .join('\n');

      form.hidden = true;
      resultEl.hidden = false;
      resultEl.innerHTML = `
        <div class="notice notice--success" style="display: grid; gap: 0.85rem;">
          <h2 style="font-size: 1.4rem;">Bulk Enquiry Received — Ref ${UI.escapeHtml(saved.referenceId)}</h2>
          <p>Thank you, <strong>${UI.escapeHtml(payload.customerName)}</strong>. We have recorded your requirement for <strong>${UI.escapeHtml(payload.quantity)}</strong> ${UI.escapeHtml(payload.occasion)} hampers (${UI.escapeHtml(payload.budget)}) for delivery in <strong>${UI.escapeHtml(payload.city)}</strong>.</p>
          <p class="field__hint" style="color: inherit;">Note: Connect <code>${UI.escapeHtml(CONFIG.bulkEnquiryEndpointPlaceholder)}</code> in <code>js/config.js</code> to forward submissions automatically to your CRM or email inbox.</p>
          <div style="display: flex; flex-wrap: wrap; gap: 0.75rem;">
            <a href="${UI.buildWhatsAppUrl(waMsg)}" target="_blank" rel="noopener noreferrer" class="btn btn--primary">
              Continue Enquiry on WhatsApp ↗
            </a>
            <button type="button" id="bulk-new-btn" class="btn btn--secondary">Submit Another Enquiry</button>
          </div>
        </div>
      `;

      document.getElementById('bulk-new-btn')?.addEventListener('click', () => {
        form.reset();
        form.hidden = false;
        resultEl.hidden = true;
      });
    });
  }

  // ------------------------------------------------------------------------
  // 7. CONTACT US PAGE
  // ------------------------------------------------------------------------
  if (page === 'contact') {
    const form = document.getElementById('contact-form');
    const statusEl = document.getElementById('contact-result');
    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!UI.validateForm(form)) return;
      const fd = new FormData(form);
      const waMsg = `Hello Gifting Gesture, I am ${fd.get('name')} (${fd.get('phone')}). Topic: ${fd.get('topic')}. ${fd.get('message')}`;
      statusEl.hidden = false;
      statusEl.innerHTML = `
        <div class="notice notice--success" style="display: grid; gap: 0.65rem;">
          <strong>Message prepared for our Bengaluru studio.</strong>
          <p>To connect this static form to email delivery on Hostinger, point the form handler to your preferred endpoint (e.g., Formspree or PHP mailer).</p>
          <div>
            <a href="${UI.buildWhatsAppUrl(waMsg)}" target="_blank" rel="noopener noreferrer" class="btn btn--primary btn--sm">Send Immediately on WhatsApp ↗</a>
          </div>
        </div>
      `;
      form.reset();
    });
  }
});
