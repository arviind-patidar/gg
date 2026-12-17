/**
 * Gifting Gesture — Page-Specific Controllers
 */
(() => {
  function boot() {
    const UI = window.GIFTING_UI;
    const DATA = window.GIFTING_DATA;
    const STORE = window.GIFTING_STORE;
    const CONFIG = window.GIFTING_CONFIG;

    if (!UI || !DATA || !STORE || !CONFIG) return;

    try {
      UI.init();
    } catch (err) {
      console.error('UI initialization warning:', err);
    }

    const page = document.body.dataset.page || '';

    // ----------------------------------------------------------------------
    // 1. HOMEPAGE
    // ----------------------------------------------------------------------
    if (page === 'home') {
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

      const weddingFeaturedEl = document.getElementById('home-wedding-featured');
      if (weddingFeaturedEl) {
        const weddingProducts = DATA.PRODUCTS.filter((p) => p.featuredWedding).slice(0, 6);
        weddingFeaturedEl.innerHTML = weddingProducts.map((p) => UI.renderProductCard(p)).join('');
      }

      const bestsellersGrid = document.getElementById('home-bestsellers-grid');
      const priceFiltersEl = document.getElementById('home-price-filters');
      if (bestsellersGrid && priceFiltersEl) {
        let activeBracket = 'all';

        const renderBestsellers = () => {
          let items = DATA.filterProducts({ priceBracket: activeBracket });
          if (activeBracket === 'all') {
            items = items.filter((p) => p.featuredBudget).slice(0, 8);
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

      const nlForm = document.getElementById('newsletter-form');
      const nlStatus = document.getElementById('newsletter-status');
      nlForm?.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!UI.validateForm(nlForm)) return;
        const email = document.getElementById('nl-email').value.trim();
        const subject = encodeURIComponent('Festive & Wedding Lookbook Updates Request');
        const body = encodeURIComponent(`Please share seasonal hamper updates with: ${email}`);
        const waUrl = UI.buildWhatsAppUrl(`Hello Gifting Gesture, please share festive & wedding hamper updates on my email: ${email}`);
        nlStatus.hidden = false;
        nlStatus.innerHTML = `
          <p><strong>Email updates automation is not yet connected to a mailing server.</strong></p>
          <p style="margin-block-start: 0.35rem;">Send your request directly for <strong>${UI.escapeHtml(email)}</strong> via WhatsApp or Email:</p>
          <div style="display: flex; flex-wrap: wrap; gap: 0.55rem; margin-block-start: 0.65rem;">
            <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--primary btn--sm">Request on WhatsApp ↗</a>
            <a href="mailto:${UI.escapeHtml(CONFIG.supportEmail)}?subject=${subject}&body=${body}" class="btn btn--secondary btn--sm">Send via Email</a>
          </div>
        `;
        nlForm.reset();
      });
    }

    // ----------------------------------------------------------------------
    // 2. COLLECTION PAGES (Wedding, Return, Festival, Personalised, Corporate)
    // ----------------------------------------------------------------------
    if (page === 'collection') {
      const grid = document.getElementById('collection-grid');
      const countEl = document.getElementById('collection-count');
      const defaultCategory = document.body.dataset.category || 'all';
      const categorySelect = document.getElementById('filter-category');
      const priceSelect = document.getElementById('filter-price');
      const sortSelect = document.getElementById('filter-sort');
      const searchInput = document.getElementById('collection-search');
      const subFilterBtns = document.querySelectorAll('[data-subcategory]');

      if (categorySelect && !categorySelect.options.length) {
        categorySelect.innerHTML = DATA.CATEGORIES.map(
          (cat) => `<option value="${UI.escapeHtml(cat.id)}">${UI.escapeHtml(cat.label)}</option>`
        ).join('');
      }

      let activeSub = '';

      const renderCollection = () => {
        if (!grid) return;
        const selectedCat = categorySelect && categorySelect.value !== 'all' ? categorySelect.value : defaultCategory;
        const items = DATA.filterProducts({
          category: selectedCat,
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
              No hampers matched your selected filters. Try resetting filters or <a href="bulk-order.html" class="text-link">request a custom hamper quote →</a>
            </div>
          `;
          return;
        }

        grid.innerHTML = items
          .map((p) =>
            UI.renderProductCard(p, {
              showBulkHint: defaultCategory === 'return-gifts' || defaultCategory === 'corporate-gifting'
            })
          )
          .join('');
      };

      categorySelect?.addEventListener('change', renderCollection);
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

      const hash = window.location.hash.replace('#', '');
      const hashBtn = hash ? document.querySelector(`[data-hash="${hash}"]`) : null;
      if (hashBtn) {
        hashBtn.click();
      } else {
        renderCollection();
      }
    }

    // ----------------------------------------------------------------------
    // 3. PRODUCT DETAIL PAGE
    // ----------------------------------------------------------------------
    if (page === 'product') {
      const slug = new URLSearchParams(window.location.search).get('slug');
      const product = DATA.getProductBySlug(slug) || DATA.PRODUCTS[0];
      const canonicalUrl = `${CONFIG.siteBaseUrl}/product.html?slug=${encodeURIComponent(product.slug)}`;

      document.title = `${product.name} (${DATA.formatINR(product.price)}) | Gifting Gesture`;
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute(
          'content',
          `${product.name} — ${product.shortDesc} Shop individual gifts and bulk hampers from Gifting Gesture, Nimbahera, Rajasthan.`
        );
      }
      const canonicalLink = document.querySelector('link[rel="canonical"]');
      if (canonicalLink) canonicalLink.setAttribute('href', canonicalUrl);

      const bcCurrent = document.getElementById('pdp-breadcrumb-name');
      if (bcCurrent) bcCurrent.textContent = product.name;

      const ldScript = document.getElementById('pdp-jsonld');
      if (ldScript) {
        ldScript.textContent = JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: product.name,
          image: product.images.map((i) => `${CONFIG.siteBaseUrl}/${i.src}`),
          description: product.description,
          category: product.category,
          brand: { '@type': 'Brand', name: CONFIG.brandName },
          offers: {
            '@type': 'Offer',
            priceCurrency: 'INR',
            price: String(product.price),
            url: canonicalUrl
          }
        });
      }

      const root = document.getElementById('pdp-root');
      if (root) {
        const wishlisted = STORE.isWishlisted(product.id);
        const productWaUrl = UI.buildWhatsAppUrl(
          `Hello Gifting Gesture, I would like to enquire about ${product.name} (${DATA.formatINR(product.price)}).`
        );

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
                ${product.personalisable ? '<span class="badge badge--gold">Optional Personalisation Available</span>' : ''}
              </div>
              <h1 style="font-size: var(--text-3xl);">${UI.escapeHtml(product.name)}</h1>
              <p class="pdp-price">${DATA.formatINR(product.price)} <span class="field__hint" style="font-family: var(--font-sans); font-weight: 400;">(Standard curated hamper)</span></p>
              <p style="color: var(--charcoal-soft);">${UI.escapeHtml(product.description)}</p>

              <div class="pdp-box">
                <strong>Standard Features — What&rsquo;s Included</strong>
                <ul class="pdp-included-list">
                  ${product.included.map((item) => `<li><span aria-hidden="true">✓</span><span>${UI.escapeHtml(item)}</span></li>`).join('')}
                </ul>
              </div>

              <div class="pdp-box">
                <strong>Packaging &amp; Bulk Availability</strong>
                <p class="field__hint" style="margin-block-start: 0.3rem;">${UI.escapeHtml(product.packaging)}</p>
                <p class="field__hint" style="margin-block-start: 0.35rem;"><strong>Bulk Option:</strong> ${UI.escapeHtml(product.bulkNote)}</p>
              </div>

              <form id="pdp-order-form" class="form-grid" novalidate>
                ${
                  product.personalisable
                    ? `<fieldset class="form-fieldset">
                        <legend>Optional Personalisation (Leave blank for standard hamper)</legend>
                        <p class="field__hint" style="margin-block-start: 0.25rem;">Standard hampers ship as pictured. Fill these optional fields only if you want custom name tags, ribbons, or greeting messages.</p>
                        <div class="form-grid" style="margin-block-start: 0.75rem;">
                          <div class="form-grid form-grid--2">
                            <div class="field">
                              <label for="pdp-names" class="field__label">Customer / Couple Name</label>
                              <input type="text" id="pdp-names" class="field__control" placeholder="e.g. Aarav &amp; Diya">
                            </div>
                            <div class="field">
                              <label for="pdp-occasion" class="field__label">Occasion</label>
                              <select id="pdp-occasion" class="field__control">
                                <option value="">Select occasion (optional)</option>
                                <option value="Wedding Return Gift">Wedding Return Gift</option>
                                <option value="Engagement / Haldi / Mehendi">Engagement / Haldi / Mehendi</option>
                                <option value="Diwali / Rakhi / Festival">Diwali / Rakhi / Festival</option>
                                <option value="Birthday / Anniversary">Birthday / Anniversary</option>
                                <option value="Corporate Gifting">Corporate Gifting</option>
                              </select>
                            </div>
                          </div>
                          <div class="field">
                            <label for="pdp-color" class="field__label">Preferred Packaging Colour</label>
                            <select id="pdp-color" class="field__control">
                              <option value="">Standard curated packaging</option>
                              ${DATA.PACKAGING_COLORS.map((c) => `<option value="${UI.escapeHtml(c)}">${UI.escapeHtml(c)}</option>`).join('')}
                            </select>
                          </div>
                          <div class="field">
                            <label for="pdp-message" class="field__label">Custom Message for Card / Tag</label>
                            <textarea id="pdp-message" class="field__control" rows="2" placeholder="e.g. Warm wishes on your celebration."></textarea>
                          </div>
                        </div>
                      </fieldset>`
                    : ''
                }

                <div style="display: flex; flex-wrap: wrap; align-items: flex-end; gap: 1rem;">
                  <div>
                    <span class="field__label" style="display: block; margin-block-end: 0.3rem;">Quantity</span>
                    <div class="qty-stepper">
                      <button type="button" id="pdp-qty-dec" aria-label="Decrease quantity">−</button>
                      <input type="number" id="pdp-qty" value="1" min="1" max="500" aria-label="Product quantity">
                      <button type="button" id="pdp-qty-inc" aria-label="Increase quantity">+</button>
                    </div>
                  </div>
                  <div style="flex: 1 1 260px; display: flex; flex-wrap: wrap; gap: 0.65rem;">
                    <button type="submit" class="btn btn--primary" style="flex: 1 1 150px;">Add to Cart</button>
                    <button type="button" id="pdp-buy-now" class="btn btn--terracotta" style="flex: 1 1 130px;">Buy Now</button>
                    <button type="button" class="btn btn--secondary" data-wish-id="${UI.escapeHtml(product.id)}" aria-pressed="${wishlisted ? 'true' : 'false'}" aria-label="Save to wishlist">
                      ${wishlisted ? 'Saved' : 'Wishlist'}
                    </button>
                  </div>
                </div>
              </form>

              <div style="display: flex; flex-wrap: wrap; gap: 0.75rem;">
                <a href="${productWaUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--secondary" style="flex: 1 1 200px;">WhatsApp Enquiry ↗</a>
                <a href="bulk-order.html?product=${encodeURIComponent(product.slug)}" class="btn btn--secondary" style="flex: 1 1 200px;">Bulk Order Enquiry →</a>
              </div>

              <div class="pdp-box">
                <label for="pdp-pincode" class="field__label">Check Delivery Serviceability (Nimbahera, Chittorgarh &amp; India)</label>
                <div style="display: flex; flex-wrap: wrap; gap: 0.55rem; margin-block-start: 0.45rem;">
                  <input type="text" id="pdp-pincode" class="field__control" style="flex: 1 1 180px;" inputmode="numeric" maxlength="6" placeholder="Enter 6-digit PIN (e.g. 312601)">
                  <button type="button" id="pdp-pin-check" class="btn btn--secondary">Check</button>
                </div>
                <p id="pdp-pin-result" class="field__hint" style="margin-block-start: 0.45rem;" aria-live="polite">
                  Dispatched from Nimbahera, Rajasthan (312601) across Chittorgarh, nearby regions, and supported pan-India courier pin codes.
                </p>
              </div>
            </div>
          </div>
        `;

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

        document.getElementById('pdp-pin-check')?.addEventListener('click', () => {
          const pin = (document.getElementById('pdp-pincode').value || '').trim();
          const result = document.getElementById('pdp-pin-result');
          if (!/^\d{6}$/.test(pin)) {
            result.style.color = 'var(--status-error)';
            result.textContent = 'Please enter a valid 6-digit Indian PIN code (for example, 312601).';
            return;
          }
          result.style.color = 'var(--status-success)';
          if (pin.startsWith(CONFIG.serviceableRegions.localNimbaheraPrefix)) {
            result.textContent = `PIN ${pin} (Nimbahera region): Local delivery & pickup coordination supported. Confirm your date on WhatsApp for personalised or bulk orders.`;
          } else if (pin.startsWith(CONFIG.serviceableRegions.chittorgarhPrefix)) {
            result.textContent = `PIN ${pin} (Chittorgarh & nearby): Supported regional delivery. Contact us on WhatsApp to confirm dispatch schedule.`;
          } else if (CONFIG.serviceableRegions.rajasthanPrefixes.some((p) => pin.startsWith(p))) {
            result.textContent = `PIN ${pin} (Rajasthan): Courier delivery supported for standard & bulk cartons. Confirm timeline with our team before ordering.`;
          } else {
            result.style.color = 'var(--status-info)';
            result.textContent = `PIN ${pin} (Pan-India): Available where courier partner serviceability is supported. Please check with us on WhatsApp for fragile or bulk dispatches.`;
          }
        });
      }

      const relatedEl = document.getElementById('pdp-related');
      if (relatedEl) {
        const related = DATA.PRODUCTS.filter(
          (p) => p.id !== product.id && p.categories.some((c) => product.categories.includes(c))
        ).slice(0, 4);
        relatedEl.innerHTML = related.map((p) => UI.renderProductCard(p)).join('');
      }
    }

    // ----------------------------------------------------------------------
    // 4. SHOPPING CART PAGE
    // ----------------------------------------------------------------------
    if (page === 'cart') {
      const listEl = document.getElementById('cart-items-list');
      const summaryEl = document.getElementById('cart-summary-box');

      const renderCartPage = () => {
        if (!listEl || !summaryEl) return;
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
            <p class="field__hint">Add hampers to see subtotal, shipping estimates, and checkout options.</p>
            <a href="bulk-order.html" class="btn btn--secondary btn--full">Looking for Bulk Hampers?</a>
          `;
          return;
        }

        const subtotal = STORE.getCartSubtotal();
        const totalQty = STORE.getCartCount();
        const shipping = subtotal >= CONFIG.serviceableRegions.freeShippingThreshold ? 0 : CONFIG.serviceableRegions.standardShippingFee;
        const cartWaUrl = UI.buildWhatsAppUrl(UI.buildCartWhatsAppMessage(cart, subtotal));

        listEl.innerHTML = `
          ${
            totalQty >= 10
              ? `<div class="notice notice--info" style="margin-block-end: 1rem;">
                  Ordering <strong>${totalQty} hampers</strong>? You can also request custom bulk pricing &amp; personalised tags. <a href="bulk-order.html" class="text-link">Open Bulk Order Enquiry →</a>
                </div>`
              : ''
          }
          <div style="display: grid; gap: 1rem;">
            ${cart
              .map(
                (item) => `
              <div class="cart-item cart-item--page">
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
                          <strong>Optional Personalisation:</strong>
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
          <div style="margin-block-start: 1.25rem;">
            <a href="wedding-gifts.html" class="text-link">← Continue Shopping</a>
          </div>
        `;

        summaryEl.innerHTML = `
          <h2 style="font-size: 1.35rem;">Order Summary</h2>
          <div class="summary-row"><span>Items (${totalQty})</span><span>${DATA.formatINR(subtotal)}</span></div>
          <div class="summary-row"><span>Estimated Delivery</span><span>${shipping === 0 ? 'Free' : DATA.formatINR(shipping)}</span></div>
          <div class="summary-row"><span>Taxes</span><span>Included</span></div>
          <div class="summary-row summary-row--total"><span>Total Order Value</span><span>${DATA.formatINR(subtotal + shipping)}</span></div>
          <p class="field__hint">${UI.escapeHtml(CONFIG.serviceableRegions.taxNote)} Free delivery above ${DATA.formatINR(CONFIG.serviceableRegions.freeShippingThreshold)}.</p>
          <a href="checkout.html" class="btn btn--primary btn--full">Proceed to Checkout</a>
          <a href="${cartWaUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--secondary btn--full">Order / Enquire on WhatsApp ↗</a>
          <a href="bulk-order.html" class="text-link" style="justify-self: center;">Switch to Bulk Order Enquiry →</a>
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

    // ----------------------------------------------------------------------
    // 5. CHECKOUT PAGE
    // ----------------------------------------------------------------------
    if (page === 'checkout') {
      const summaryEl = document.getElementById('checkout-summary');
      const form = document.getElementById('checkout-form');
      const resultEl = document.getElementById('checkout-result');

      const renderSummary = () => {
        if (!summaryEl) return;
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
          <div class="summary-row"><span>Estimated Delivery Charges</span><span>${shipping === 0 ? 'Free' : DATA.formatINR(shipping)}</span></div>
          <div class="summary-row"><span>Applicable Taxes</span><span>Included</span></div>
          <div class="summary-row summary-row--total"><span>Final Amount</span><span>${DATA.formatINR(subtotal + shipping)}</span></div>
          <p class="field__hint">${UI.escapeHtml(CONFIG.serviceableRegions.taxNote)}</p>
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

        const itemsText = cart
          .map((i) => {
            const cust = i.personalisation
              ? ` (${[i.personalisation.names, i.personalisation.occasion, i.personalisation.color, i.personalisation.message].filter(Boolean).join('; ')})`
              : '';
            return `• ${i.name} × ${i.quantity} = ${DATA.formatINR(i.price * i.quantity)}${cust}`;
          })
          .join('\n');

        const waMsg = [
          `Hello Gifting Gesture, Order Request (${saved.referenceId}):`,
          itemsText,
          `Subtotal: ${DATA.formatINR(subtotal)}`,
          `Estimated Delivery: ${shipping === 0 ? 'Free' : DATA.formatINR(shipping)}`,
          `Final Estimated Amount: ${DATA.formatINR(total)}`,
          `Customer: ${fd.get('name')} | ${fd.get('phone')} | ${fd.get('email')}`,
          `Address: ${fd.get('address')}, ${fd.get('city')}, ${fd.get('state')} - ${fd.get('pincode')}`,
          fd.get('notes') ? `Delivery Notes: ${fd.get('notes')}` : ''
        ]
          .filter(Boolean)
          .join('\n');

        const waUrl = UI.buildWhatsAppUrl(waMsg);
        window.open(waUrl, '_blank', 'noopener,noreferrer');

        resultEl.hidden = false;
        resultEl.innerHTML = `
          <div class="notice notice--info" style="display: grid; gap: 0.75rem;">
            <h2 style="font-size: 1.25rem;">Order Request Prepared — Ref ${UI.escapeHtml(saved.referenceId)}</h2>
            <p><strong>No online payment has been charged and no automated server confirmation has been sent.</strong> Razorpay backend integration is not yet connected.</p>
            <p>Please send the prefilled order request on WhatsApp (or email) so our Nimbahera team can confirm availability, delivery schedule, and payment link:</p>
            <div style="display: flex; flex-wrap: wrap; gap: 0.65rem;">
              <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--primary">Send Order via WhatsApp ↗</a>
              <a href="mailto:${UI.escapeHtml(CONFIG.supportEmail)}?subject=${encodeURIComponent(`Order Request ${saved.referenceId}`)}&body=${encodeURIComponent(waMsg)}" class="btn btn--secondary">Send via Email</a>
            </div>
          </div>
        `;
        resultEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      });
    }

    // ----------------------------------------------------------------------
    // 6. BULK ORDER ENQUIRY PAGE
    // ----------------------------------------------------------------------
    if (page === 'bulk') {
      const form = document.getElementById('bulk-enquiry-form');
      const resultEl = document.getElementById('bulk-enquiry-result');
      const productSelect = document.getElementById('bulk-product');
      const qtyInput = document.getElementById('bulk-qty');
      const qtyTierHint = document.getElementById('bulk-qty-tier');
      const dateInput = document.getElementById('bulk-date');
      const productParam = new URLSearchParams(window.location.search).get('product');

      if (dateInput) {
        const now = new Date();
        const yyyy = now.getFullYear();
        const mm = String(now.getMonth() + 1).padStart(2, '0');
        const dd = String(now.getDate()).padStart(2, '0');
        const todayIso = `${yyyy}-${mm}-${dd}`;
        dateInput.min = todayIso;
        dateInput.addEventListener('change', () => {
          if (dateInput.value && dateInput.value < todayIso) {
            dateInput.setCustomValidity('Please select today or a future delivery date.');
          } else {
            dateInput.setCustomValidity('');
          }
        });
      }

      if (productSelect) {
        productSelect.innerHTML = [
          '<option value="Custom / Not decided yet">Custom / Not decided yet</option>',
          ...DATA.PRODUCTS.map(
            (p) => `<option value="${UI.escapeHtml(`${p.name} (${DATA.formatINR(p.price)})`)}" data-slug="${UI.escapeHtml(p.slug)}">${UI.escapeHtml(p.name)} — ${DATA.formatINR(p.price)}</option>`
          )
        ].join('');

        if (productParam) {
          const match = DATA.getProductBySlug(productParam);
          if (match) {
            const opt = [...productSelect.options].find((o) => o.dataset.slug === match.slug);
            if (opt) productSelect.value = opt.value;
          }
        }
      }

      const updateTierHint = () => {
        if (!qtyInput || !qtyTierHint) return;
        const val = Number(qtyInput.value);
        if (!val || val < 1) {
          qtyTierHint.textContent = '1–9: Individual · 10–49: Small quantity enquiry · 50+: Customised bulk order';
        } else if (val <= 9) {
          qtyTierHint.textContent = `${val} pieces: Individual order (also available directly via Shopping Bag).`;
        } else if (val <= 49) {
          qtyTierHint.textContent = `${val} pieces: Small quantity enquiry — personalised tags & pricing supported.`;
        } else {
          qtyTierHint.textContent = `${val} pieces: Customised bulk order — eligible for custom sleeves & bulk coordination.`;
        }
      };
      qtyInput?.addEventListener('input', updateTierHint);
      updateTierHint();

      form?.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!UI.validateForm(form)) return;

        const fd = new FormData(form);
        const payload = Object.fromEntries(fd.entries());
        const saved = STORE.saveBulkEnquiry(payload);

        const waMsg = [
          `Hello Gifting Gesture, Bulk Order Enquiry (${saved.referenceId}):`,
          `Customer Name: ${payload.customerName}`,
          `Mobile Number: ${payload.mobile}`,
          `Email Address: ${payload.email}`,
          `Occasion: ${payload.occasion}`,
          `Expected Quantity: ${payload.quantity} pieces`,
          `Budget Per Hamper: ${payload.budget}`,
          `Preferred Delivery Date: ${payload.deliveryDate}`,
          `Delivery Location: ${payload.city}`,
          `Preferred Product: ${payload.preferredProduct || 'Not specified'}`,
          `Personalisation Requirements: ${payload.personalisation}`,
          payload.message ? `Additional Message: ${payload.message}` : ''
        ]
          .filter(Boolean)
          .join('\n');

        const waUrl = UI.buildWhatsAppUrl(waMsg);
        window.open(waUrl, '_blank', 'noopener,noreferrer');

        form.hidden = true;
        resultEl.hidden = false;
        resultEl.innerHTML = `
          <div class="notice notice--info" style="display: grid; gap: 0.85rem;">
            <h2 style="font-size: 1.35rem;">Enquiry Ready to Send on WhatsApp — Ref ${UI.escapeHtml(saved.referenceId)}</h2>
            <p>We have formatted your details for <strong>${UI.escapeHtml(payload.quantity)}</strong> ${UI.escapeHtml(payload.occasion)} pieces (${UI.escapeHtml(payload.budget)}) to <strong>${UI.escapeHtml(payload.city)}</strong>. <strong>Please send the opened WhatsApp message (or email below) so our team receives your enquiry</strong>—no backend CRM is connected yet.</p>
            <div style="display: flex; flex-wrap: wrap; gap: 0.75rem;">
              <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--primary">
                Open WhatsApp Message ↗
              </a>
              <a href="mailto:${UI.escapeHtml(CONFIG.supportEmail)}?subject=${encodeURIComponent(`Bulk Enquiry ${saved.referenceId} - ${payload.occasion}`)}&body=${encodeURIComponent(waMsg)}" class="btn btn--secondary">
                Send via Email
              </a>
              <button type="button" id="bulk-new-btn" class="btn btn--secondary">Edit / New Enquiry</button>
            </div>
          </div>
        `;

        document.getElementById('bulk-new-btn')?.addEventListener('click', () => {
          form.hidden = false;
          resultEl.hidden = true;
        });
      });
    }

    // ----------------------------------------------------------------------
    // 7. CONTACT US PAGE
    // ----------------------------------------------------------------------
    if (page === 'contact') {
      const form = document.getElementById('contact-form');
      const statusEl = document.getElementById('contact-result');
      form?.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!UI.validateForm(form)) return;
        const fd = new FormData(form);
        const waMsg = [
          `Hello Gifting Gesture,`,
          `Name: ${fd.get('name')}`,
          `Mobile: ${fd.get('phone')}`,
          `Email: ${fd.get('email')}`,
          `Topic: ${fd.get('topic')}`,
          `Message: ${fd.get('message')}`
        ].join('\n');
        const waUrl = UI.buildWhatsAppUrl(waMsg);
        window.open(waUrl, '_blank', 'noopener,noreferrer');

        statusEl.hidden = false;
        statusEl.innerHTML = `
          <div class="notice notice--info" style="display: grid; gap: 0.65rem;">
            <strong>Message ready to send to Gifting Gesture (${UI.escapeHtml(CONFIG.whatsappDisplay)}).</strong>
            <p>Since this is a static storefront without an email server, please complete sending via WhatsApp or your email client:</p>
            <div style="display: flex; flex-wrap: wrap; gap: 0.6rem;">
              <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--primary btn--sm">Send on WhatsApp ↗</a>
              <a href="mailto:${UI.escapeHtml(CONFIG.supportEmail)}?subject=${encodeURIComponent(`Contact Enquiry: ${fd.get('topic')}`)}&body=${encodeURIComponent(waMsg)}" class="btn btn--secondary btn--sm">Open Email App</a>
            </div>
          </div>
        `;
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
