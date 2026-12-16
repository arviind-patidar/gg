/**
 * Gifting Gesture — Shared UI Components, Modals, Cart Sheet, Validation & WhatsApp
 */
window.GIFTING_UI = (() => {
  const { PRODUCTS, formatINR, getProductBySlug } = window.GIFTING_DATA;
  const STORE = window.GIFTING_STORE;
  const CONFIG = window.GIFTING_CONFIG;

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function buildWhatsAppUrl(message) {
    const cleanNum = String(CONFIG.whatsappNumber || '').replace(/\D/g, '');
    return `https://wa.me/${cleanNum}?text=${encodeURIComponent(message)}`;
  }

  // Polite toast notification
  let toastTimer = null;
  function showToast(message) {
    let region = document.getElementById('gg-toast-region');
    if (!region) {
      region = document.createElement('div');
      region.id = 'gg-toast-region';
      region.className = 'toast-region';
      region.setAttribute('aria-live', 'polite');
      region.setAttribute('role', 'status');
      document.body.appendChild(region);
    }
    region.innerHTML = `<div class="toast">${escapeHtml(message)}</div>`;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      region.innerHTML = '';
    }, 3200);
  }

  // Light-dismiss fallback for browsers without <dialog closedby="any">
  function enableLightDismissFallback(dialog) {
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;
    const isOutside = (e) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    dialog.addEventListener('pointerdown', (e) => {
      pressedOutside = isOutside(e);
    });
    dialog.addEventListener('pointerup', (e) => {
      if (pressedOutside && isOutside(e)) dialog.close();
    });
  }

  // Product card markup
  function renderProductCard(product, { showBulkHint = false } = {}) {
    const wishlisted = STORE.isWishlisted(product.id);
    const img = product.images[0];
    return `
      <article class="product-card" data-product-id="${escapeHtml(product.id)}">
        <div class="product-card__media">
          <a href="product.html?slug=${encodeURIComponent(product.slug)}" aria-label="View ${escapeHtml(product.name)}">
            <img
              class="product-card__img"
              src="${escapeHtml(img.src)}"
              alt="${escapeHtml(img.alt)}"
              width="760"
              height="760"
              loading="lazy"
            >
          </a>
          <div class="product-card__badges">
            ${product.badge ? `<span class="badge badge--gold">${escapeHtml(product.badge)}</span>` : ''}
          </div>
          <button
            type="button"
            class="product-card__wish"
            data-wish-id="${escapeHtml(product.id)}"
            aria-pressed="${wishlisted ? 'true' : 'false'}"
            aria-label="${wishlisted ? 'Remove' : 'Save'} ${escapeHtml(product.name)} to wishlist"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="${wishlisted ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
              <path d="M12 21s-7-4.35-9.33-8.36C.67 9.2 2.4 5 6.5 5c2.2 0 3.9 1.15 5.5 3 1.6-1.85 3.3-3 5.5-3 4.1 0 5.83 4.2 3.83 7.64C19 16.65 12 21 12 21z"/>
            </svg>
          </button>
        </div>
        <div class="product-card__body">
          <span class="product-card__category">${escapeHtml(product.category)}</span>
          <h3 class="product-card__title">
            <a href="product.html?slug=${encodeURIComponent(product.slug)}">${escapeHtml(product.name)}</a>
          </h3>
          <div class="product-card__meta">
            <span class="product-card__price">${formatINR(product.price)}</span>
            ${product.personalisable ? '<span class="product-card__personalisable">Personalisation available</span>' : ''}
          </div>
          ${showBulkHint ? `<p class="field__hint">${escapeHtml(product.bulkNote)}</p>` : ''}
          <div class="product-card__actions">
            <button type="button" class="btn btn--primary btn--sm" data-add-cart="${escapeHtml(product.id)}">
              Add to Cart
            </button>
            <button type="button" class="btn btn--secondary btn--sm" data-quick-view="${escapeHtml(product.slug)}">
              Quick View
            </button>
          </div>
        </div>
      </article>
    `;
  }

  function injectSharedDialogs() {
    if (document.getElementById('gg-search-dialog')) return;

    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navItems = [
      { label: 'Home', href: 'index.html' },
      { label: 'Wedding Gifts', href: 'wedding-gifts.html' },
      { label: 'Return Gifts', href: 'return-gifts.html' },
      { label: 'Festival Gifts', href: 'festival-gifts.html' },
      { label: 'Personalised Gifts', href: 'personalised-hampers.html' },
      { label: 'Corporate Gifting', href: 'corporate-gifting.html' },
      { label: 'Bulk Order Enquiry', href: 'bulk-order.html' },
      { label: 'About Us', href: 'about.html' },
      { label: 'Contact Us', href: 'contact.html' }
    ];

    const wrapper = document.createElement('div');
    wrapper.innerHTML = `
      <!-- Mobile Navigation Drawer -->
      <dialog id="gg-nav-drawer" class="nav-drawer" closedby="any" aria-label="Mobile navigation">
        <div class="nav-drawer__header">
          <span class="brand-logo__name">Gifting Gesture</span>
          <button type="button" class="icon-btn" id="gg-nav-close" aria-label="Close navigation menu" autofocus>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path d="M18 6 6 18M6 6l12 12"/>
            </svg>
          </button>
        </div>
        <nav aria-label="Mobile menu">
          <ul class="nav-drawer__list">
            ${navItems
              .map(
                (item) => `
              <li>
                <a href="${item.href}" class="nav-drawer__link" ${currentPage === item.href ? 'aria-current="page"' : ''}>
                  <span>${escapeHtml(item.label)}</span>
                  <span aria-hidden="true">→</span>
                </a>
              </li>`
              )
              .join('')}
          </ul>
        </nav>
        <div class="nav-drawer__footer">
          <a href="bulk-order.html" class="btn btn--terracotta btn--full">Request Bulk Quote</a>
          <a href="cart.html" class="btn btn--secondary btn--full">View Shopping Bag</a>
        </div>
      </dialog>

      <!-- Search Modal -->
      <dialog id="gg-search-dialog" class="modal-dialog" closedby="any" aria-labelledby="gg-search-title">
        <div class="modal-header">
          <h1 id="gg-search-title" class="modal-title">Search Gift Hampers</h1>
          <button type="button" class="icon-btn" data-close-dialog="gg-search-dialog" aria-label="Close search">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>
          </button>
        </div>
        <div class="modal-body">
          <search>
            <form id="gg-search-form" role="search">
              <div class="field">
                <label for="gg-search-input" class="field__label">Search by hamper name, item, or occasion</label>
                <input type="search" id="gg-search-input" class="field__control" placeholder="Try &ldquo;potli&rdquo;, &ldquo;diya&rdquo;, &ldquo;Diwali&rdquo;, or &ldquo;rakhi&rdquo;..." autofocus>
              </div>
            </form>
          </search>
          <div style="margin-block: 1rem 1.25rem;">
            <p class="field__hint" style="margin-block-end: 0.5rem;">Quick filters:</p>
            <div class="filter-pills">
              <button type="button" class="filter-pill" data-search-preset="potli">Dry Fruit Potli</button>
              <button type="button" class="filter-pill" data-search-preset="diya">Brass Diya</button>
              <button type="button" class="filter-pill" data-search-preset="diwali">Diwali</button>
              <button type="button" class="filter-pill" data-search-preset="rakhi">Rakhi</button>
              <button type="button" class="filter-pill" data-search-preset="wedding">Wedding</button>
            </div>
          </div>
          <div id="gg-search-results" class="products-grid" aria-live="polite"></div>
        </div>
      </dialog>

      <!-- Quick View Modal -->
      <dialog id="gg-quickview-dialog" class="modal-dialog" closedby="any" aria-labelledby="gg-qv-title">
        <div class="modal-header">
          <h1 id="gg-qv-title" class="modal-title">Hamper Preview</h1>
          <button type="button" class="icon-btn" data-close-dialog="gg-quickview-dialog" aria-label="Close quick view" autofocus>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>
          </button>
        </div>
        <div id="gg-qv-body" class="modal-body"></div>
      </dialog>

      <!-- Wishlist Modal -->
      <dialog id="gg-wishlist-dialog" class="modal-dialog modal-dialog--narrow" closedby="any" aria-labelledby="gg-wish-title">
        <div class="modal-header">
          <h1 id="gg-wish-title" class="modal-title">Saved Wishlist</h1>
          <button type="button" class="icon-btn" data-close-dialog="gg-wishlist-dialog" aria-label="Close wishlist" autofocus>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>
          </button>
        </div>
        <div id="gg-wish-body" class="modal-body"></div>
      </dialog>

      <!-- Account / Order Requests Modal -->
      <dialog id="gg-account-dialog" class="modal-dialog modal-dialog--narrow" closedby="any" aria-labelledby="gg-acc-title">
        <div class="modal-header">
          <h1 id="gg-acc-title" class="modal-title">Guest Account &amp; Saved Requests</h1>
          <button type="button" class="icon-btn" data-close-dialog="gg-account-dialog" aria-label="Close account panel" autofocus>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>
          </button>
        </div>
        <div id="gg-acc-body" class="modal-body"></div>
      </dialog>

      <!-- Slide-over Shopping Bag Sheet -->
      <dialog id="gg-cart-sheet" class="sheet-dialog" closedby="any" aria-labelledby="gg-cart-sheet-title">
        <div class="modal-header">
          <h1 id="gg-cart-sheet-title" class="modal-title">Your Shopping Bag</h1>
          <button type="button" class="icon-btn" data-close-dialog="gg-cart-sheet" aria-label="Close shopping bag" autofocus>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>
          </button>
        </div>
        <div id="gg-cart-sheet-body" class="modal-body"></div>
        <div id="gg-cart-sheet-footer" class="sheet-footer"></div>
      </dialog>
    `;
    document.body.appendChild(wrapper);

    // Register light-dismiss fallbacks for Safari
    wrapper.querySelectorAll('dialog[closedby="any"]').forEach(enableLightDismissFallback);
  }

  function syncBadges() {
    const cartCount = STORE.getCartCount();
    const wishCount = STORE.getWishlist().length;

    document.querySelectorAll('[data-cart-badge]').forEach((el) => {
      el.textContent = String(cartCount);
      el.hidden = cartCount <= 0;
    });

    document.querySelectorAll('[data-wish-badge]').forEach((el) => {
      el.textContent = String(wishCount);
      el.hidden = wishCount <= 0;
    });

    document.querySelectorAll('[data-wish-id]').forEach((btn) => {
      const active = STORE.isWishlisted(btn.dataset.wishId);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      const svg = btn.querySelector('svg');
      if (svg) svg.setAttribute('fill', active ? 'currentColor' : 'none');
    });
  }

  function renderSearchResults(query = '') {
    const container = document.getElementById('gg-search-results');
    if (!container) return;
    const matches = window.GIFTING_DATA.filterProducts({ search: query });
    if (!matches.length) {
      container.innerHTML = `
        <div class="notice notice--info" style="grid-column: 1 / -1;">
          No hampers matched &ldquo;${escapeHtml(query)}&rdquo;. Try searching for <strong>potli</strong>, <strong>diya</strong>, <strong>Diwali</strong>, or request a <a href="bulk-order.html" class="text-link">custom bulk hamper</a>.
        </div>`;
      return;
    }
    container.innerHTML = matches.slice(0, 6).map((p) => renderProductCard(p)).join('');
  }

  function openQuickView(slug) {
    const product = getProductBySlug(slug);
    const dialog = document.getElementById('gg-quickview-dialog');
    const body = document.getElementById('gg-qv-body');
    const title = document.getElementById('gg-qv-title');
    if (!product || !dialog || !body) return;

    title.textContent = product.name;
    body.innerHTML = `
      <div class="quick-view-grid">
        <img class="quick-view__img" src="${escapeHtml(product.images[0].src)}" alt="${escapeHtml(product.images[0].alt)}" width="760" height="760">
        <div style="display: grid; gap: 0.9rem;">
          <div style="display: flex; flex-wrap: wrap; gap: 0.5rem; align-items: center;">
            <span class="badge badge--sage">${escapeHtml(product.category)}</span>
            ${product.personalisable ? '<span class="badge badge--gold">Personalisation Available</span>' : ''}
          </div>
          <p class="pdp-price">${formatINR(product.price)}</p>
          <p style="color: var(--charcoal-soft);">${escapeHtml(product.description)}</p>
          <div class="pdp-box">
            <strong style="font-size: 0.875rem;">What&rsquo;s included in this hamper:</strong>
            <ul class="pdp-included-list">
              ${product.included.map((item) => `<li><span aria-hidden="true">•</span><span>${escapeHtml(item)}</span></li>`).join('')}
            </ul>
          </div>
          <p class="field__hint">${escapeHtml(product.bulkNote)}</p>
          <div style="display: flex; flex-wrap: wrap; gap: 0.65rem; margin-block-start: 0.25rem;">
            <button type="button" class="btn btn--primary" data-add-cart="${escapeHtml(product.id)}" data-close-after="gg-quickview-dialog">
              Add to Cart — ${formatINR(product.price)}
            </button>
            <a href="product.html?slug=${encodeURIComponent(product.slug)}" class="btn btn--secondary">
              Personalise &amp; Full Details
            </a>
          </div>
          <div>
            <a href="bulk-order.html?product=${encodeURIComponent(product.slug)}" class="text-link">Need 25+ hampers? Request Bulk Quote →</a>
          </div>
        </div>
      </div>
    `;
    dialog.showModal();
  }

  function renderWishlistDialog() {
    const body = document.getElementById('gg-wish-body');
    if (!body) return;
    const ids = STORE.getWishlist();
    const items = ids.map((id) => getProductBySlug(id)).filter(Boolean);

    if (!items.length) {
      body.innerHTML = `
        <div style="text-align: center; padding: 1.5rem 0; display: grid; gap: 0.9rem;">
          <p style="color: var(--charcoal-soft);">Your wishlist is empty. Tap the heart icon on any hamper to shortlist ideas for your occasion.</p>
          <div><a href="wedding-gifts.html" class="btn btn--primary">Explore Wedding Hampers</a></div>
        </div>
      `;
      return;
    }

    body.innerHTML = `
      <div style="display: grid; gap: 0.9rem;">
        ${items
          .map(
            (item) => `
          <div class="cart-item">
            <img class="cart-item__img" src="${escapeHtml(item.images[0].src)}" alt="${escapeHtml(item.images[0].alt)}" width="88" height="88">
            <div style="display: grid; gap: 0.4rem;">
              <a href="product.html?slug=${encodeURIComponent(item.slug)}" style="font-family: var(--font-serif); font-size: 1.05rem;">${escapeHtml(item.name)}</a>
              <span style="font-weight: 600;">${formatINR(item.price)}</span>
              <div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">
                <button type="button" class="btn btn--primary btn--sm" data-add-cart="${escapeHtml(item.id)}">Add to Bag</button>
                <button type="button" class="btn btn--secondary btn--sm" data-wish-id="${escapeHtml(item.id)}">Remove</button>
              </div>
            </div>
          </div>`
          )
          .join('')}
      </div>
    `;
  }

  function renderCartSheet() {
    const body = document.getElementById('gg-cart-sheet-body');
    const footer = document.getElementById('gg-cart-sheet-footer');
    if (!body || !footer) return;

    const cart = STORE.getCart();
    if (!cart.length) {
      body.innerHTML = `
        <div style="text-align: center; padding: 2rem 0; display: grid; gap: 1rem;">
          <p style="color: var(--charcoal-soft);">Your shopping bag is currently empty.</p>
          <a href="return-gifts.html" class="btn btn--primary">Browse Return Gifts (from ₹249)</a>
          <a href="bulk-order.html" class="btn btn--secondary">Planning a Bulk Order?</a>
        </div>
      `;
      footer.innerHTML = '';
      return;
    }

    body.innerHTML = `
      <div style="display: grid; gap: 0.9rem;">
        ${cart
          .map(
            (item) => `
          <div class="cart-item">
            <img class="cart-item__img" src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" width="88" height="88">
            <div style="display: grid; gap: 0.35rem;">
              <div style="display: flex; justify-content: space-between; gap: 0.5rem;">
                <a href="product.html?slug=${encodeURIComponent(item.slug)}" style="font-family: var(--font-serif); font-size: 1rem;">${escapeHtml(item.name)}</a>
                <button type="button" class="icon-btn" style="min-inline-size: 32px; min-block-size: 32px;" data-remove-line="${escapeHtml(item.lineKey)}" aria-label="Remove ${escapeHtml(item.name)}">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>
                </button>
              </div>
              <span style="font-weight: 600; font-size: 0.9375rem;">${formatINR(item.price)} &times; ${item.quantity} = ${formatINR(item.price * item.quantity)}</span>
              ${
                item.personalisation
                  ? `<p class="field__hint">${[
                      item.personalisation.names && `Names: ${item.personalisation.names}`,
                      item.personalisation.color && `Box: ${item.personalisation.color}`,
                      item.personalisation.occasion && `Occasion: ${item.personalisation.occasion}`
                    ]
                      .filter(Boolean)
                      .map(escapeHtml)
                      .join(' · ')}</p>`
                  : ''
              }
              <div style="display: flex; align-items: center; gap: 0.5rem; margin-block-start: 0.25rem;">
                <div class="qty-stepper" aria-label="Quantity for ${escapeHtml(item.name)}">
                  <button type="button" data-qty-delta="-1" data-line-key="${escapeHtml(item.lineKey)}" aria-label="Decrease quantity">−</button>
                  <input type="text" inputmode="numeric" value="${item.quantity}" aria-label="Quantity" readonly>
                  <button type="button" data-qty-delta="1" data-line-key="${escapeHtml(item.lineKey)}" aria-label="Increase quantity">+</button>
                </div>
              </div>
            </div>
          </div>`
          )
          .join('')}
      </div>
    `;

    const subtotal = STORE.getCartSubtotal();
    const totalQty = STORE.getCartCount();
    footer.innerHTML = `
      <div class="summary-row summary-row--total" style="border-top: none; padding-block-start: 0;">
        <span>Subtotal (${totalQty} ${totalQty === 1 ? 'hamper' : 'hampers'})</span>
        <span>${formatINR(subtotal)}</span>
      </div>
      <p class="field__hint">Free Bengaluru delivery on orders above ${formatINR(CONFIG.serviceableRegions.freeShippingThreshold)}.</p>
      <div style="display: grid; gap: 0.55rem;">
        <a href="checkout.html" class="btn btn--primary btn--full">Proceed to Checkout</a>
        <a href="cart.html" class="btn btn--secondary btn--full">View Full Bag &amp; Bulk Options</a>
      </div>
    `;
  }

  function renderAccountDialog() {
    const body = document.getElementById('gg-acc-body');
    if (!body) return;
    const drafts = STORE.getOrderDrafts();
    body.innerHTML = `
      <div style="display: grid; gap: 1rem;">
        <div class="notice notice--info">
          <strong>Guest Checkout Active:</strong> No account password is required to browse, personalise, or submit a bulk enquiry. Customer login &amp; order tracking portal will connect once backend authentication is enabled.
        </div>
        <div>
          <h2 style="font-size: 1.1rem; margin-block-end: 0.5rem;">Quick Shortcuts</h2>
          <div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">
            <a href="cart.html" class="btn btn--secondary btn--sm">Shopping Bag (${STORE.getCartCount()})</a>
            <a href="bulk-order.html" class="btn btn--secondary btn--sm">Bulk Order Enquiry</a>
            <a href="contact.html" class="btn btn--secondary btn--sm">Contact Concierge</a>
          </div>
        </div>
        ${
          drafts.length
            ? `<div>
                <h2 style="font-size: 1.1rem; margin-block-end: 0.5rem;">Recent Saved Order Requests (This Browser)</h2>
                <ul style="display: grid; gap: 0.5rem;">
                  ${drafts
                    .slice(0, 3)
                    .map(
                      (d) => `<li class="pdp-box" style="padding: 0.75rem 1rem;">
                        <strong>${escapeHtml(d.referenceId)}</strong> &middot; ${formatINR(d.total)} (${d.itemCount} items)<br>
                        <span class="field__hint">Status: Pending Payment Gateway / WhatsApp Confirmation</span>
                      </li>`
                    )
                    .join('')}
                </ul>
              </div>`
            : ''
        }
      </div>
    `;
  }

  function initWhatsAppWidget() {
    if (document.getElementById('gg-whatsapp-widget')) return;
    const wrap = document.createElement('div');
    wrap.id = 'gg-whatsapp-widget';
    wrap.className = 'whatsapp-fab-wrap';
    wrap.innerHTML = `
      <div id="gg-wa-popover" class="whatsapp-popover" hidden>
        <div class="whatsapp-popover__head">
          <strong class="whatsapp-popover__title">WhatsApp Gifting Concierge</strong>
          <button type="button" class="icon-btn" id="gg-wa-close" style="min-inline-size: 32px; min-block-size: 32px;" aria-label="Close WhatsApp options">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>
          </button>
        </div>
        <div class="whatsapp-popover__list">
          <a class="whatsapp-popover__item" target="_blank" rel="noopener noreferrer" data-wa-intent="product">
            <span>Ask about a product</span><span aria-hidden="true">↗</span>
          </a>
          <a class="whatsapp-popover__item" target="_blank" rel="noopener noreferrer" data-wa-intent="bulk">
            <span>Request bulk pricing</span><span aria-hidden="true">↗</span>
          </a>
          <a class="whatsapp-popover__item" target="_blank" rel="noopener noreferrer" data-wa-intent="personalisation">
            <span>Discuss personalisation</span><span aria-hidden="true">↗</span>
          </a>
          <a class="whatsapp-popover__item" target="_blank" rel="noopener noreferrer" data-wa-intent="assistance">
            <span>Get order assistance</span><span aria-hidden="true">↗</span>
          </a>
        </div>
        <p class="field__hint" style="margin-block-start: 0.65rem;">Configurable number in <code>js/config.js</code></p>
      </div>
      <button type="button" id="gg-wa-toggle" class="whatsapp-fab" aria-expanded="false" aria-controls="gg-wa-popover">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.8 14.11c-.24.68-1.42 1.3-1.97 1.38-.51.07-1.15.1-1.85-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.03-2.48.27-.3.59-.38.79-.38.2 0 .4 0 .57.01.18.01.43-.07.67.51.25.6.84 2.06.91 2.21.07.15.12.33.02.53-.1.2-.15.33-.3.5-.15.17-.31.38-.45.51-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.05 1.14 1.01 2.1 1.33 2.4 1.48.3.15.48.13.66-.08.18-.2.76-.88.96-1.18.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.97.3.15.5.22.57.35.07.12.07.72-.17 1.4z"/>
        </svg>
        <span>WhatsApp Us</span>
      </button>
    `;
    document.body.appendChild(wrap);

    const toggle = document.getElementById('gg-wa-toggle');
    const popover = document.getElementById('gg-wa-popover');
    const closeBtn = document.getElementById('gg-wa-close');

    const updateLinks = () => {
      const slugParam = new URLSearchParams(window.location.search).get('slug');
      const activeProduct = slugParam ? getProductBySlug(slugParam) : null;
      const productLabel = activeProduct ? activeProduct.name : 'your gift hampers';

      const intents = {
        product: `Hello Gifting Gesture, I would like to ask about ${productLabel}.`,
        bulk: `Hello Gifting Gesture, I would like bulk pricing details for an upcoming occasion.`,
        personalisation: `Hello Gifting Gesture, I would like to discuss name tags, custom messages, and ribbon colours for ${productLabel}.`,
        assistance: `Hello Gifting Gesture, I need assistance with my gifting order or delivery in Karnataka.`
      };
      popover.querySelectorAll('[data-wa-intent]').forEach((link) => {
        link.href = buildWhatsAppUrl(intents[link.dataset.waIntent] || intents.assistance);
      });
    };

    toggle.addEventListener('click', () => {
      const opening = popover.hidden;
      if (opening) updateLinks();
      popover.hidden = !opening;
      toggle.setAttribute('aria-expanded', opening ? 'true' : 'false');
    });

    closeBtn.addEventListener('click', () => {
      popover.hidden = true;
      toggle.setAttribute('aria-expanded', 'false');
      toggle.focus();
    });
  }

  // Accessible form validation sync (Modern Web Guidance :user-invalid + aria-invalid)
  function initFormValidation() {
    const linkError = (el, shown) => {
      const errorId = el.dataset.error;
      if (!errorId) return;
      const ids = (el.getAttribute('aria-describedby') || '')
        .split(/\s+/)
        .filter((id) => id && id !== errorId);
      if (shown) ids.push(errorId);
      if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
      else el.removeAttribute('aria-describedby');
    };

    const announcer = document.createElement('div');
    announcer.setAttribute('aria-live', 'polite');
    announcer.className = 'visually-hidden';
    document.body.appendChild(announcer);

    const supportsUserInvalid = (() => {
      try {
        return CSS.supports('selector(:user-invalid)');
      } catch {
        return false;
      }
    })();

    const dirtySet = new WeakSet();

    const syncField = (el, { forceShow = false, announce = false } = {}) => {
      if (!el || !el.matches || !el.matches('input, select, textarea')) return;
      if (!el.willValidate) return;
      const valid = el.validity.valid;
      const isUserInvalid = supportsUserInvalid ? el.matches(':user-invalid') : (dirtySet.has(el) && !valid);
      const showInvalid = forceShow ? !valid : isUserInvalid;

      if (!supportsUserInvalid && dirtySet.has(el)) {
        el.classList.toggle('user-invalid-fallback', !valid);
        el.classList.toggle('user-valid-fallback', valid);
      }

      el.setAttribute('aria-invalid', showInvalid ? 'true' : 'false');
      linkError(el, showInvalid);

      if (showInvalid && announce && el.dataset.error) {
        const errNode = document.getElementById(el.dataset.error);
        if (errNode) announcer.textContent = errNode.textContent.trim();
      }
    };

    document.querySelectorAll('form.gg-validated-form input, form.gg-validated-form select, form.gg-validated-form textarea').forEach((el) => {
      el.setAttribute('aria-invalid', 'false');
    });

    document.addEventListener(
      'blur',
      (e) => {
        if (e.target.closest?.('form.gg-validated-form')) {
          dirtySet.add(e.target);
          syncField(e.target, { announce: true });
        }
      },
      true
    );

    document.addEventListener('input', (e) => {
      if (e.target.closest?.('form.gg-validated-form') && e.target.hasAttribute('aria-invalid')) {
        syncField(e.target);
      }
    });

    document.addEventListener(
      'change',
      (e) => {
        if (e.target.closest?.('form.gg-validated-form')) {
          dirtySet.add(e.target);
          syncField(e.target, { announce: true });
        }
      },
      true
    );

    return {
      validateForm(form) {
        const controls = [...form.querySelectorAll('input, select, textarea')];
        let firstInvalid = null;
        controls.forEach((ctrl) => {
          dirtySet.add(ctrl);
          syncField(ctrl, { forceShow: true });
          if (!firstInvalid && ctrl.willValidate && !ctrl.validity.valid) {
            firstInvalid = ctrl;
          }
        });
        if (firstInvalid) {
          firstInvalid.focus();
          return false;
        }
        return true;
      }
    };
  }

  function wireGlobalEvents() {
    // Sticky header shadow
    const header = document.querySelector('.site-header');
    if (header) {
      const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 12);
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }

    // Mobile drawer
    const navOpenBtn = document.getElementById('nav-open-btn');
    const navDrawer = document.getElementById('gg-nav-drawer');
    const navCloseBtn = document.getElementById('gg-nav-close');
    if (navOpenBtn && navDrawer) {
      navOpenBtn.addEventListener('click', () => {
        navDrawer.showModal();
        navOpenBtn.setAttribute('aria-expanded', 'true');
      });
      navDrawer.addEventListener('close', () => {
        navOpenBtn.setAttribute('aria-expanded', 'false');
      });
      navCloseBtn?.addEventListener('click', () => navDrawer.close());
    }

    // Header Icon Triggers
    document.querySelectorAll('[data-open-search]').forEach((btn) =>
      btn.addEventListener('click', () => {
        renderSearchResults(document.getElementById('gg-search-input')?.value || '');
        document.getElementById('gg-search-dialog')?.showModal();
      })
    );

    document.querySelectorAll('[data-open-wishlist]').forEach((btn) =>
      btn.addEventListener('click', () => {
        renderWishlistDialog();
        document.getElementById('gg-wishlist-dialog')?.showModal();
      })
    );

    document.querySelectorAll('[data-open-account]').forEach((btn) =>
      btn.addEventListener('click', () => {
        renderAccountDialog();
        document.getElementById('gg-account-dialog')?.showModal();
      })
    );

    document.querySelectorAll('[data-open-cart]').forEach((btn) =>
      btn.addEventListener('click', () => {
        renderCartSheet();
        document.getElementById('gg-cart-sheet')?.showModal();
      })
    );

    // Search Input & Presets
    const searchInput = document.getElementById('gg-search-input');
    searchInput?.addEventListener('input', (e) => renderSearchResults(e.target.value));
    document.getElementById('gg-search-form')?.addEventListener('submit', (e) => e.preventDefault());

    // Delegated click handlers across document
    document.addEventListener('click', (e) => {
      const closeTarget = e.target.closest('[data-close-dialog]');
      if (closeTarget) {
        document.getElementById(closeTarget.dataset.closeDialog)?.close();
        return;
      }

      const presetBtn = e.target.closest('[data-search-preset]');
      if (presetBtn && searchInput) {
        searchInput.value = presetBtn.dataset.searchPreset;
        renderSearchResults(searchInput.value);
        searchInput.focus();
        return;
      }

      const addBtn = e.target.closest('[data-add-cart]');
      if (addBtn) {
        const product = getProductBySlug(addBtn.dataset.addCart);
        STORE.addToCart(addBtn.dataset.addCart, 1);
        showToast(`Added "${product?.name || 'Hamper'}" to your shopping bag.`);
        if (addBtn.dataset.closeAfter) {
          document.getElementById(addBtn.dataset.closeAfter)?.close();
        }
        renderCartSheet();
        return;
      }

      const qvBtn = e.target.closest('[data-quick-view]');
      if (qvBtn) {
        openQuickView(qvBtn.dataset.quickView);
        return;
      }

      const wishBtn = e.target.closest('[data-wish-id]');
      if (wishBtn) {
        const added = STORE.toggleWishlist(wishBtn.dataset.wishId);
        const product = getProductBySlug(wishBtn.dataset.wishId);
        showToast(added ? `Saved "${product?.name}" to wishlist.` : `Removed "${product?.name}" from wishlist.`);
        if (document.getElementById('gg-wishlist-dialog')?.open) {
          renderWishlistDialog();
        }
        return;
      }

      const qtyBtn = e.target.closest('[data-qty-delta]');
      if (qtyBtn) {
        const lineKey = qtyBtn.dataset.lineKey;
        const delta = Number(qtyBtn.dataset.qtyDelta);
        const item = STORE.getCart().find((i) => i.lineKey === lineKey);
        if (item) {
          STORE.updateCartQty(lineKey, item.quantity + delta);
          renderCartSheet();
        }
        return;
      }

      const removeBtn = e.target.closest('[data-remove-line]');
      if (removeBtn) {
        STORE.removeCartItem(removeBtn.dataset.removeLine);
        renderCartSheet();
        showToast('Removed hamper from shopping bag.');
      }
    });

    document.addEventListener('gg:cart-updated', syncBadges);
    document.addEventListener('gg:wishlist-updated', syncBadges);
  }

  let formValidator = null;
  function init() {
    injectSharedDialogs();
    initWhatsAppWidget();
    wireGlobalEvents();
    syncBadges();
    formValidator = initFormValidation();
  }

  return {
    init,
    escapeHtml,
    buildWhatsAppUrl,
    showToast,
    renderProductCard,
    openQuickView,
    validateForm: (form) => (formValidator ? formValidator.validateForm(form) : form.checkValidity())
  };
})();
