/**
 * Central Product Catalogue & Occasion Metadata — Gifting Gesture
 * Data-driven structure: edit, add, or reorder hampers in one place.
 */

window.GIFTING_DATA = (function () {
  const PACKAGING_COLORS = [
    'Champagne Beige',
    'Warm Ivory',
    'Sage Green',
    'Muted Terracotta',
    'Soft Gold Ribbon'
  ];

  const CATEGORIES = [
    { id: 'all', label: 'All Categories' },
    { id: 'wedding-return-gifts', label: 'Wedding Return Gifts' },
    { id: 'wedding-hampers', label: 'Wedding Hampers' },
    { id: 'diwali-gifts', label: 'Diwali Gifts' },
    { id: 'rakhi-gifts', label: 'Rakhi Gifts' },
    { id: 'personalised-gifts', label: 'Personalised Gifts' },
    { id: 'birthday-anniversary', label: 'Birthday & Anniversary Gifts' },
    { id: 'corporate-gifting', label: 'Corporate Gifting' }
  ];

  const PRODUCTS = [
    {
      id: 'gg-potli-249',
      slug: 'dry-fruits-potli',
      name: 'Dry Fruits Potli',
      category: 'Wedding Return Gifts',
      categories: ['wedding-gifts', 'return-gifts', 'wedding-return-gifts', 'festival-gifts', 'diwali-gifts', 'rakhi-gifts', 'personalised-gifts'],
      price: 249,
      featuredBudget: true,
      featuredWedding: true,
      personalisable: true,
      badge: 'Wedding Return Gift',
      shortDesc: 'Ivory silk-finish drawstring potli filled with assorted almonds, cashews, and pistachios.',
      description:
        'A timeless, pocket-friendly wedding favour designed for Haldi, Mehendi, and marriage return gifting. Each reusable potli features gold zari trim, pearl-tipped drawstrings, a fresh dry-fruit pouch inside, and optional couple name tags.',
      included: [
        'Reusable ivory silk-blend drawstring potli bag',
        'Assorted almonds, cashews & raisins food-grade pouch (100g)',
        'Gold zari & faux-pearl tassel finish',
        'Customised occasion tag (optional)'
      ],
      packaging: 'Individually packed in breathable linen-look pouch with optional custom ribbon tag and tamper-evident food-safe inner seal.',
      bulkMinQty: 25,
      bulkNote: 'Single pieces accepted; custom embroidered or printed family tags available for 50+ wedding bulk orders.',
      images: [
        { src: 'assets/images/products/dry-fruit-potli.webp', alt: 'Dry Fruits Potli in ivory silk-finish fabric with gold zari trim' },
        { src: 'assets/images/gallery/detail-potli-craft.webp', alt: 'Close-up of woven zari drawstring and pearl potli craft' },
        { src: 'assets/images/gallery/detail-ribbon-wrapping.webp', alt: 'Champagne satin ribbon and personalised gift tag finish' }
      ]
    },
    {
      id: 'gg-wristband-299',
      slug: 'devotional-wrist-band-set',
      name: 'Devotional Sacred Wrist Band Set',
      category: 'Return & Festive Gifts',
      categories: ['wedding-gifts', 'return-gifts', 'wedding-return-gifts', 'festival-gifts', 'rakhi-gifts', 'personalised-gifts'],
      price: 299,
      featuredBudget: true,
      featuredWedding: false,
      personalisable: true,
      badge: 'Spiritual Return Gift',
      shortDesc: 'Sacred red-and-gold braided devotional wrist bands with engraved brass Om & Swastik beads in a linen gift box.',
      description:
        'Thoughtfully assembled for pooja ceremonies, Rakhi, griha pravesh, and auspicious wedding return favours. Combines finely braided mauli threads with brass devotional beads and tiny roli-chawal glass vials inside a champagne-beige keepsake box.',
      included: [
        'Set of 2 sacred braided devotional wrist bands with antique brass charms',
        'Miniature roli & chawal glass vials',
        'Champagne-beige presentation box with botanical insert card',
        'Optional family blessing card or event monogram'
      ],
      packaging: 'Soft champagne cotton-lined rigid tray with sage satin ribbon and protective inner sleeve.',
      bulkMinQty: 25,
      bulkNote: 'Ideal for pooja ceremonies, temple visits, and wedding welcome baskets in bulk quantities.',
      images: [
        { src: 'assets/images/products/devotional-wrist-band.webp', alt: 'Devotional Sacred Wrist Band Set with brass spiritual beads and linen gift box' },
        { src: 'assets/images/gallery/detail-ribbon-wrapping.webp', alt: 'Sage satin ribbon and blessing card detail' },
        { src: 'assets/images/gallery/detail-potli-craft.webp', alt: 'Traditional hand-finished cord and zari craft detail' }
      ]
    },
    {
      id: 'gg-diya-399',
      slug: 'traditional-diya-set',
      name: 'Traditional Diya Set',
      category: 'Wedding Return & Festive Gifts',
      categories: ['wedding-gifts', 'return-gifts', 'wedding-return-gifts', 'festival-gifts', 'diwali-gifts', 'corporate-gifting'],
      price: 399,
      featuredBudget: true,
      featuredWedding: true,
      personalisable: true,
      badge: 'Festive & Return Gift',
      shortDesc: 'Pair of hammered antique-brass tealight diyas nestled in a warm ivory keepsake box.',
      description:
        'Rooted in Indian ceremonial warmth with clean boutique styling. Two weighty brass diyas arrive cushioned in a sage-trimmed linen box alongside dripless wax tealights and an optional family greeting card.',
      included: [
        'Set of 2 hammered brass diyas',
        '4 smokeless soy wax tealights',
        'Warm ivory rigid gift box with scalloped trim',
        'Complimentary festive or wedding return card'
      ],
      packaging: 'Cushioned EVA foam tray wrapped in recycled ivory card and sage satin ribbon.',
      bulkMinQty: 25,
      bulkNote: 'Popular choice for housewarming, Diwali pooja favours, and 50+ wedding return gift orders.',
      images: [
        { src: 'assets/images/products/traditional-diya-box.webp', alt: 'Traditional Diya Set with two hammered brass diyas and tealights in ivory box' },
        { src: 'assets/images/gallery/detail-diya-brass.webp', alt: 'Lit brass diya warm glow styling detail' },
        { src: 'assets/images/gallery/detail-ribbon-wrapping.webp', alt: 'Custom sage ribbon and tag detail' }
      ]
    },
    {
      id: 'gg-candle-499',
      slug: 'scented-candle-jar',
      name: 'Scented Candle Jar Box',
      category: 'Personalised & Corporate Gifts',
      categories: ['wedding-gifts', 'return-gifts', 'wedding-return-gifts', 'festival-gifts', 'diwali-gifts', 'rakhi-gifts', 'personalised-hampers', 'personalised-gifts', 'birthday-anniversary', 'corporate-gifting'],
      price: 499,
      featuredBudget: true,
      featuredWedding: false,
      personalisable: true,
      badge: 'Hand-Poured Candle',
      shortDesc: 'Amber glass soy-wax candle jar with brushed brass lid, botanical accents, and keepsake matchbox.',
      description:
        'Minimalist, aromatic, and suited for almost every celebration—from Haldi favours and birthdays to Diwali desk gifts. Poured in warm amber glass with a brushed brass lid and presented in a warm ivory keepsake box.',
      included: [
        'Amber glass hand-poured soy candle jar (180g) with brushed brass lid',
        'Minimalist wooden matchbox in ivory sleeve',
        'Pressed botanical accent sprig',
        'Optional personalised jar label or greeting note'
      ],
      packaging: 'Corrugated fluted inner cradle inside a linen-textured ivory presentation box.',
      bulkMinQty: 20,
      bulkNote: 'Custom fragrance label printing and company or couple monograms supported on 30+ boxes.',
      images: [
        { src: 'assets/images/products/candle-jar.webp', alt: 'Scented Candle Jar Box with amber glass jar, brass lid, and matchbox in ivory box' },
        { src: 'assets/images/gallery/detail-ribbon-wrapping.webp', alt: 'Sage satin ribbon and cream gift tag styling' },
        { src: 'assets/images/gallery/detail-diya-brass.webp', alt: 'Warm evening candle and brass lighting ambience' }
      ]
    },
    {
      id: 'gg-perfume-hanky-649',
      slug: 'perfume-with-hanky-set',
      name: 'Perfume & Embroidered Hanky Set',
      category: 'Wedding & Personalised Gifts',
      categories: ['wedding-gifts', 'return-gifts', 'wedding-return-gifts', 'personalised-hampers', 'personalised-gifts', 'birthday-anniversary', 'corporate-gifting'],
      price: 649,
      featuredBudget: true,
      featuredWedding: true,
      personalisable: true,
      badge: 'Guest & Executive',
      shortDesc: 'Glass eau de parfum mist bottle paired with a finely folded pure cotton embroidered handkerchief.',
      description:
        'A refined duo created for wedding guests, groomsmen/bridesmaid hampers, birthdays, and thoughtful executive gifts. Combines a warm floral-woody glass perfume bottle with a neatly folded scalloped cotton hanky in a champagne-beige gift box.',
      included: [
        'Glass spray perfume mist bottle (50ml) in champagne finish',
        'Soft cotton handkerchief with subtle embroidered border',
        'Custom champagne-beige rigid box with sage green ribbon bow',
        'Optional recipient name card'
      ],
      packaging: 'Die-cut velvet-touch inner insert securing the glass flacon safely alongside the folded linen.',
      bulkMinQty: 20,
      bulkNote: 'Initial embroidery or custom event sleeve tags available on 25+ wedding and corporate sets.',
      images: [
        { src: 'assets/images/products/perfume-hanky-set.webp', alt: 'Perfume and Embroidered Hanky Set inside champagne rigid box with sage ribbon' },
        { src: 'assets/images/gallery/detail-ribbon-wrapping.webp', alt: 'Satin ribbon bow and personalised note detail' },
        { src: 'assets/images/gallery/detail-potli-craft.webp', alt: 'Fine textile finishing and border detail' }
      ]
    },
    {
      id: 'gg-personalised-799',
      slug: 'personalised-keepsake-gift-box',
      name: 'Personalised Keepsake Gift Box',
      category: 'Personalised Gifts',
      categories: ['wedding-gifts', 'wedding-hampers', 'personalised-hampers', 'personalised-gifts', 'birthday-anniversary', 'corporate-gifting'],
      price: 799,
      featuredBudget: true,
      featuredWedding: false,
      personalisable: true,
      badge: 'Custom Monogram',
      shortDesc: 'Customisable champagne & sage box with fluted brass-lidded jar, wax-sealed greeting card, and custom name tag.',
      description:
        'Designed specifically around names, dates, and heartfelt notes. Includes a reusable fluted glass jar with a solid brass lid, textured cream note card sealed with botanical brass wax, and tailored ribbon palette matched to your occasion.',
      included: [
        'Fluted glass keepsake apothecary jar with brass lid',
        'Wax-sealed textured cotton note card with custom message',
        'Signature two-tone champagne & sage rigid keepsake box',
        'Personalised name tag & preferred satin ribbon colour'
      ],
      packaging: 'Two-piece champagne and sage rigid presentation box tied with hand-knotted satin ribbon.',
      bulkMinQty: 15,
      bulkNote: 'Custom guest-by-guest name tags or company logo sleeves crafted for weddings and corporate events.',
      images: [
        { src: 'assets/images/products/personalised-gift-box.webp', alt: 'Personalised Keepsake Gift Box with fluted brass-lidded jar and wax-sealed card' },
        { src: 'assets/images/gallery/detail-ribbon-wrapping.webp', alt: 'Custom satin ribbon and personalised wax seal card' },
        { src: 'assets/images/gallery/detail-curated-jars.webp', alt: 'Glass and brass keepsake jar craftsmanship' }
      ]
    },
    {
      id: 'gg-photo-frame-899',
      slug: 'decorative-stand-photo-frame',
      name: 'Decorative Brass-Stand Photo Frame',
      category: 'Wedding & Personalised Gifts',
      categories: ['wedding-gifts', 'wedding-hampers', 'return-gifts', 'personalised-hampers', 'personalised-gifts', 'birthday-anniversary', 'corporate-gifting'],
      price: 899,
      featuredBudget: true,
      featuredWedding: true,
      personalisable: true,
      badge: 'Keepsake Frame',
      shortDesc: 'Arched antique-brass decorative stand tabletop photo frame in a warm linen keepsake gift box.',
      description:
        'A sculptural desk or bedside keepsake meant to stay out on display long after the celebration ends. Crafted with a delicate botanical-motif brass tabletop stand and beaded bezel, cushioned inside our champagne gift box.',
      included: [
        'Antique brushed-brass arched tabletop photo frame (4x6 inch)',
        'Ornate botanical decorative easel stand',
        'Linen-lined keepsake gift box with soft protective wrapping',
        'Optional milestone inscription or wedding date card'
      ],
      packaging: 'Protective corner cushions in a warm ivory linen box finished with sage ribbon.',
      bulkMinQty: 15,
      bulkNote: 'Print insert cards can carry couple monograms, anniversary dates, or corporate milestone notes.',
      images: [
        { src: 'assets/images/products/decorative-photo-frame.webp', alt: 'Decorative Brass-Stand Photo Frame with arched gold tabletop easel in ivory box' },
        { src: 'assets/images/gallery/detail-diya-brass.webp', alt: 'Brushed antique brass craft detail' },
        { src: 'assets/images/gallery/detail-ribbon-wrapping.webp', alt: 'Minimal ribbon and gift card presentation' }
      ]
    },
    {
      id: 'gg-platter-999',
      slug: 'dry-fruits-platter',
      name: 'Assorted Dry Fruits Platter',
      category: 'Wedding & Festive Hampers',
      categories: ['wedding-gifts', 'wedding-hampers', 'festival-gifts', 'diwali-gifts', 'corporate-gifting'],
      price: 999,
      featuredBudget: true,
      featuredWedding: true,
      personalisable: true,
      badge: 'Wedding & Corporate',
      shortDesc: 'Round brass-rimmed wooden & cane serving platter filled with four graded dry fruits and rose petals.',
      description:
        'Created for hospitality room trays, family gifting, and Diwali exchanges. A handcrafted round wooden and cane platter divided into four neat compartments holding whole almonds, cashews, green pistachios, and golden raisins garnished with dried rose petals.',
      included: [
        'Reusable brass-rimmed wooden & cane serving platter',
        'Whole California almonds, jumbo cashews, pistachios & raisins (approx. 350g total)',
        'Food-safe sealed clear overwrap with gold crest seal',
        'Custom event sleeve or greeting card'
      ],
      packaging: 'Hygienically shrink-sealed platter presented inside an outer champagne protective box or clear ribbon wrap.',
      bulkMinQty: 15,
      bulkNote: 'Widely chosen for hotel room welcome hampers, Diwali client gifts, and Shagun gifting.',
      images: [
        { src: 'assets/images/products/dry-fruit-platter.webp', alt: 'Assorted Dry Fruits Platter in round brass-rimmed wooden and cane tray' },
        { src: 'assets/images/gallery/detail-curated-jars.webp', alt: 'Graded gourmet almonds and pistachios close-up' },
        { src: 'assets/images/gallery/detail-potli-craft.webp', alt: 'Woven festive presentation craft detail' }
      ]
    },
    {
      id: 'gg-mithai-1299',
      slug: 'dry-fruit-mithai-combo',
      name: 'Dry Fruit & Mithai Combo',
      category: 'Wedding & Festival Signatures',
      categories: ['wedding-gifts', 'wedding-hampers', 'festival-gifts', 'diwali-gifts', 'rakhi-gifts', 'birthday-anniversary', 'corporate-gifting'],
      price: 1299,
      featuredBudget: true,
      featuredWedding: true,
      personalisable: true,
      badge: 'Festive Signature',
      shortDesc: 'Champagne rigid hamper combining kaju katli & dry-fruit barfi mithai with two brass-lidded dry fruit jars.',
      description:
        'Our signature celebratory combo bringing traditional Indian sweets and dry fruits together in timeless neutral packaging. Pairs a gold-foiled box of assorted kaju katli and dry-fruit barfi with twin apothecary jars of roasted almonds and pistachios.',
      included: [
        'Assorted Kaju Katli & Dry Fruit Barfi mithai box (250g)',
        '2 brass-lidded glass jars of almonds & green pistachios',
        'Signature champagne-beige magnetic keepsake box',
        'Personalised wedding, Diwali, or corporate welcome card'
      ],
      packaging: 'Compartmentalised ivory insert tray with twin jar cradles, sealed freshness wrap, and sage ribbon.',
      bulkMinQty: 15,
      bulkNote: 'Fresh mithai packed closest to dispatch date; ideal for family invitations and VIP festive hampers.',
      images: [
        { src: 'assets/images/products/dry-fruit-mithai-combo.webp', alt: 'Dry Fruit and Mithai Combo in champagne rigid box with kaju katli and nut jars' },
        { src: 'assets/images/gallery/detail-curated-jars.webp', alt: 'Twin brass-lidded dry fruit apothecary jars' },
        { src: 'assets/images/gallery/detail-ribbon-wrapping.webp', alt: 'Sage satin ribbon and custom monogram finishing' }
      ]
    }
  ];

  const OCCASIONS = [
    {
      title: 'Wedding Return Gifts',
      subtitle: 'Starting ₹249',
      href: 'return-gifts.html',
      image: 'assets/images/occasions/return-gifts.webp',
      alt: 'Ivory raw-silk dry fruits potli and brass diya wedding return gifts'
    },
    {
      title: 'Wedding Hampers',
      subtitle: 'Platters & Combos',
      href: 'wedding-gifts.html',
      image: 'assets/images/occasions/wedding-hampers.webp',
      alt: 'Round brass-rimmed assorted dry fruits platter curated for wedding guests'
    },
    {
      title: 'Diwali Gifts',
      subtitle: 'Diyas, Mithai & Platters',
      href: 'festival-gifts.html#diwali',
      image: 'assets/images/occasions/diwali-gifts.webp',
      alt: 'Diwali gift box with traditional diyas, dry fruits, and mithai'
    },
    {
      title: 'Rakhi Gifts',
      subtitle: 'From ₹249',
      href: 'festival-gifts.html#rakhi',
      image: 'assets/images/occasions/rakhi-gifts.webp',
      alt: 'Devotional wrist bands with brass beads in a festive gift box'
    },
    {
      title: 'Birthday & Anniversary',
      subtitle: 'Frames & Perfumes',
      href: 'personalised-hampers.html#birthday-anniversary',
      image: 'assets/images/occasions/birthday-anniversary.webp',
      alt: 'Decorative brass-stand photo frame inside a champagne linen gift box'
    },
    {
      title: 'Corporate Gifts',
      subtitle: 'Candles, Platters & Sets',
      href: 'corporate-gifting.html',
      image: 'assets/images/occasions/corporate-gifts.webp',
      alt: 'Amber scented candle jar keepsake box for corporate gifting'
    }
  ];

  const PRICE_BRACKETS = [
    { id: 'all', label: 'All Prices', min: 0, max: 99999 },
    { id: 'under-399', label: 'Under ₹399', min: 0, max: 399 },
    { id: '400-699', label: '₹400–₹699', min: 400, max: 699 },
    { id: '700-999', label: '₹700–₹999', min: 700, max: 999 },
    { id: '1000-2000', label: '₹1,000–₹2,000', min: 1000, max: 2000 }
  ];

  function formatINR(amount) {
    return '₹' + Number(amount || 0).toLocaleString('en-IN');
  }

  function getProductBySlug(slug) {
    return PRODUCTS.find((p) => p.slug === slug || p.id === slug) || null;
  }

  function filterProducts({ category = 'all', priceBracket = 'all', search = '', sort = 'featured', subcategory = '' } = {}) {
    const bracket = PRICE_BRACKETS.find((b) => b.id === priceBracket) || PRICE_BRACKETS[0];
    const query = search.trim().toLowerCase();

    let list = PRODUCTS.filter((item) => {
      const catMatch = category === 'all' || item.categories.includes(category);
      const subMatch =
        !subcategory ||
        item.categories.includes(subcategory) ||
        item.category.toLowerCase().includes(subcategory.toLowerCase());
      const priceMatch = item.price >= bracket.min && item.price <= bracket.max;
      const queryMatch =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.shortDesc.toLowerCase().includes(query) ||
        item.included.some((inc) => inc.toLowerCase().includes(query));
      return catMatch && subMatch && priceMatch && queryMatch;
    });

    if (sort === 'price-asc') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sort === 'price-desc') {
      list = [...list].sort((a, b) => b.price - a.price);
    } else if (sort === 'name-asc') {
      list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    }

    return list;
  }

  return {
    PACKAGING_COLORS,
    CATEGORIES,
    PRODUCTS,
    OCCASIONS,
    PRICE_BRACKETS,
    formatINR,
    getProductBySlug,
    filterProducts
  };
})();
