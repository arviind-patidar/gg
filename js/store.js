/**
 * Gifting Gesture — Cart, Wishlist & Enquiry State Store (localStorage)
 */
window.GIFTING_STORE = (() => {
  const CART_KEY = 'gg_cart_v1';
  const WISHLIST_KEY = 'gg_wishlist_v1';
  const ENQUIRIES_KEY = 'gg_bulk_enquiries_v1';
  const ORDERS_KEY = 'gg_order_drafts_v1';

  function readJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function writeJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Storage quota or privacy mode fallback: in-memory silent no-op
    }
  }

  function emit(name, detail) {
    document.dispatchEvent(new CustomEvent(name, { detail }));
  }

  function buildLineKey(productId, personalisation) {
    if (!personalisation) return productId + '::standard';
    const norm = [
      (personalisation.names || '').trim().toLowerCase(),
      (personalisation.occasion || '').trim().toLowerCase(),
      (personalisation.color || '').trim().toLowerCase(),
      (personalisation.message || '').trim().toLowerCase()
    ].join('|');
    return `${productId}::${norm || 'standard'}`;
  }

  function getCart() {
    return readJson(CART_KEY, []);
  }

  function addToCart(productId, quantity = 1, personalisation = null) {
    const product = window.GIFTING_DATA.getProductBySlug(productId);
    if (!product) return null;

    const cleanQty = Math.max(1, Math.min(500, Number(quantity) || 1));
    const hasCustom =
      personalisation &&
      ((personalisation.names || '').trim() ||
        (personalisation.message || '').trim() ||
        (personalisation.occasion || '').trim() ||
        (personalisation.color || '').trim());

    const cleanPersonalisation = hasCustom
      ? {
          names: (personalisation.names || '').trim(),
          message: (personalisation.message || '').trim(),
          occasion: (personalisation.occasion || '').trim(),
          color: (personalisation.color || '').trim()
        }
      : null;

    const lineKey = buildLineKey(product.id, cleanPersonalisation);
    const cart = getCart();
    const existing = cart.find((item) => item.lineKey === lineKey);

    if (existing) {
      existing.quantity = Math.min(500, existing.quantity + cleanQty);
    } else {
      cart.push({
        lineKey,
        productId: product.id,
        slug: product.slug,
        name: product.name,
        price: product.price,
        image: product.images[0].src,
        quantity: cleanQty,
        personalisation: cleanPersonalisation
      });
    }

    writeJson(CART_KEY, cart);
    emit('gg:cart-updated', { cart });
    return cart;
  }

  function updateCartQty(lineKey, nextQty) {
    const qty = Number(nextQty);
    let cart = getCart();
    if (!Number.isFinite(qty) || qty <= 0) {
      cart = cart.filter((item) => item.lineKey !== lineKey);
    } else {
      cart = cart.map((item) =>
        item.lineKey === lineKey ? { ...item, quantity: Math.min(500, Math.round(qty)) } : item
      );
    }
    writeJson(CART_KEY, cart);
    emit('gg:cart-updated', { cart });
    return cart;
  }

  function removeCartItem(lineKey) {
    const cart = getCart().filter((item) => item.lineKey !== lineKey);
    writeJson(CART_KEY, cart);
    emit('gg:cart-updated', { cart });
    return cart;
  }

  function clearCart() {
    writeJson(CART_KEY, []);
    emit('gg:cart-updated', { cart: [] });
  }

  function getCartCount() {
    return getCart().reduce((sum, item) => sum + item.quantity, 0);
  }

  function getCartSubtotal() {
    return getCart().reduce((sum, item) => sum + item.price * item.quantity, 0);
  }

  function getWishlist() {
    return readJson(WISHLIST_KEY, []);
  }

  function isWishlisted(productId) {
    return getWishlist().includes(productId);
  }

  function toggleWishlist(productId) {
    const current = getWishlist();
    const exists = current.includes(productId);
    const next = exists ? current.filter((id) => id !== productId) : [...current, productId];
    writeJson(WISHLIST_KEY, next);
    emit('gg:wishlist-updated', { wishlist: next, added: !exists, productId });
    return !exists;
  }

  function saveBulkEnquiry(payload) {
    const list = readJson(ENQUIRIES_KEY, []);
    const record = {
      referenceId: 'GG-BULK-' + Date.now().toString().slice(-6),
      submittedAt: new Date().toISOString(),
      ...payload
    };
    list.unshift(record);
    writeJson(ENQUIRIES_KEY, list.slice(0, 10));
    return record;
  }

  function saveOrderDraft(payload) {
    const list = readJson(ORDERS_KEY, []);
    const record = {
      referenceId: 'GG-ORD-' + Date.now().toString().slice(-6),
      createdAt: new Date().toISOString(),
      ...payload
    };
    list.unshift(record);
    writeJson(ORDERS_KEY, list.slice(0, 10));
    return record;
  }

  function getOrderDrafts() {
    return readJson(ORDERS_KEY, []);
  }

  return {
    getCart,
    addToCart,
    updateCartQty,
    removeCartItem,
    clearCart,
    getCartCount,
    getCartSubtotal,
    getWishlist,
    isWishlisted,
    toggleWishlist,
    saveBulkEnquiry,
    saveOrderDraft,
    getOrderDrafts
  };
})();
