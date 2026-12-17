/**
 * Gifting Gesture — Central Data-Driven Product Catalogue
 * --------------------------------------------------------------------------
 * Single source of truth for all hampers, categories, and price brackets.
 * Add, remove, or update products here; all listings, search, filters,
 * quick-view modals, product detail pages, and bulk selectors update automatically.
 */
window.GIFTING_DATA = (() => {
  const PACKAGING_COLORS = [
    'Champagne Beige & Gold',
    'Sage Green & Ivory',
    'Muted Terracotta & Cream',
    'Warm Ivory Minimal'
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
    // --- A. WEDDING RETURN GIFTS & B. WEDDING HAMPERS ---
    {
      id: 'gg-potli-249',
      slug: 'elegant-dry-fruit-potli',
      name: 'Elegant Dry Fruit Potli',
      category: 'Wedding Return Gifts',
      categories: ['wedding-gifts', 'return-gifts', 'wedding-return-gifts', 'personalised-hampers', 'personalised-gifts'],
      price: 249,
      featuredBudget: true,
      featuredWedding: true,
      personalisable: true,
      badge: 'Wedding Return Gift',
      shortDesc: 'Ivory raw-silk drawstring potli filled with roasted almonds and cashews.',
      description: 'Thoughtfully crafted for marriage return gifting and Haldi/Mehendi favours. Each ivory raw-silk potli features delicate gold gotta edging, pearl tassels, and a sealed food-grade pouch of roasted almonds and whole cashews.',
      included: [
        'Hand-stitched ivory raw-silk drawstring potli (reusable)',
        '100g roasted almonds & whole cashews in sealed pouch',
        'Optional couple monogram / thank-you keepsake tag'
      ],
      packaging: 'Individually tucked into protective tissue sleeves with optional custom name tag and ribbon tint.',
      bulkMinQty: 25,
      bulkNote: 'Custom couple tags and tiered wedding pricing available for bulk quantities.',
      images: [
        { src: 'assets/images/products/dry-fruit-potli.webp', alt: 'Elegant Dry Fruit Potli in ivory raw silk beside a brass bowl of almonds and cashews' },
        { src: 'assets/images/gallery/detail-potli-craft.webp', alt: 'Close-up of silk and organza return gift potlis with gold drawstrings' },
        { src: 'assets/images/gallery/detail-curated-jars.webp', alt: 'Assorted dry fruits and satin ribbon wedding favour detailing' }
      ]
    },
    {
      id: 'gg-diya-box-399',
      slug: 'traditional-diya-gift-box',
      name: 'Traditional Diya Gift Box',
      category: 'Wedding Return Gifts',
      categories: ['wedding-gifts', 'return-gifts', 'wedding-return-gifts', 'festival-gifts', 'diwali-gifts', 'personalised-hampers', 'personalised-gifts'],
      price: 399,
      featuredBudget: true,
      featuredWedding: true,
      personalisable: true,
      badge: 'Under ₹399',
      shortDesc: 'Pair of hammered brass diyas presented in a champagne-beige keepsake box.',
      description: 'A timeless Indian return gift designed to light up your guests’ homes long after the celebrations. Houses two hammered brass diyas cushioned in shredded cream paper, finished with an optional personalised belly band.',
      included: [
        '2 hammered brass diyas',
        'Cotton wicks & tealight accent',
        'Champagne-beige rigid box with ribbon finish'
      ],
      packaging: 'Rigid champagne paperboard box finished with a satin ribbon or optional custom sleeve.',
      bulkMinQty: 25,
      bulkNote: 'Well-suited for Engagement, Sangeet, Muhurtham, and festive return gifting.',
      images: [
        { src: 'assets/images/products/traditional-diya-box.webp', alt: 'Traditional Diya Gift Box showing two hammered brass diyas in a champagne box' },
        { src: 'assets/images/gallery/detail-diya-brass.webp', alt: 'Warm lit traditional diyas and festive accents' },
        { src: 'assets/images/gallery/detail-ribbon-wrapping.webp', alt: 'Champagne satin ribbon and custom gift tag packaging detail' }
      ]
    },
    {
      id: 'gg-jar-duo-499',
      slug: 'dry-fruit-jar-duo',
      name: 'Dry Fruit Jar Duo',
      category: 'Wedding Return Gifts',
      categories: ['wedding-gifts', 'return-gifts', 'wedding-return-gifts', 'personalised-hampers', 'personalised-gifts', 'corporate-gifting'],
      price: 499,
      featuredBudget: true,
      featuredWedding: true,
      personalisable: true,
      badge: 'Keepsake Duo',
      shortDesc: 'Two airtight glass jars of spiced almonds and salted pistachios in a sage keepsake box.',
      description: 'Clean, contemporary, and appreciated across every age group. Two reusable glass jars with brushed brass-finish lids filled with cardamom-spiced almonds and lightly salted pistachios, nestled inside a sage-linen gift box.',
      included: [
        '100g spiced roasted almonds in glass jar',
        '100g lightly salted pistachios in glass jar',
        'Sage-green & ivory presentation box'
      ],
      packaging: 'Partitioned sage-linen box designed for secure handling during single and bulk dispatches.',
      bulkMinQty: 20,
      bulkNote: 'Optional custom jar lid stickers with wedding date & initials for bulk orders.',
      images: [
        { src: 'assets/images/products/dry-fruit-jar-duo.webp', alt: 'Dry Fruit Jar Duo with glass jars of almonds and pistachios and brass accents' },
        { src: 'assets/images/gallery/detail-curated-jars.webp', alt: 'Glass dry fruit jars arranged in woven bamboo wedding tray' },
        { src: 'assets/images/gallery/detail-ribbon-wrapping.webp', alt: 'Satin ribbon finish and linen keepsake tag' }
      ]
    },
    {
      id: 'gg-keepsake-699',
      slug: 'wedding-keepsake-hamper',
      name: 'Wedding Keepsake Hamper',
      category: 'Wedding Hampers',
      categories: ['wedding-gifts', 'return-gifts', 'wedding-hampers', 'wedding-return-gifts', 'personalised-hampers', 'personalised-gifts'],
      price: 699,
      featuredBudget: true,
      featuredWedding: true,
      personalisable: true,
      badge: 'Wedding Hamper',
      shortDesc: 'Balanced guest hamper with artisanal tea tin, wildflower honey jar, and brass votive.',
      description: 'Designed as an inviting guest room welcome hamper or elevated return gift. Combines wildflower honey, rose-cardamom tea tin, and a hammered brass votive inside a sage-and-cream linen box.',
      included: [
        'Artisanal rose-cardamom black tea tin (50g)',
        'Wildflower honey glass jar (120g) with wooden dipper',
        'Hammered brass tealight votive',
        'Optional personalised welcome or thank-you insert'
      ],
      packaging: 'Textured sage-linen magnetic box tied with a champagne satin ribbon.',
      bulkMinQty: 15,
      bulkNote: 'Suited for wedding hotel room welcomes and close-family return gifts.',
      images: [
        { src: 'assets/images/products/wedding-keepsake-hamper.webp', alt: 'Wedding Keepsake Hamper open with gold tea tin, honey jar, and brass votive' },
        { src: 'assets/images/gallery/detail-ribbon-wrapping.webp', alt: 'Hand-tied champagne satin bow on keepsake gift box' },
        { src: 'assets/images/gallery/detail-curated-jars.webp', alt: 'Curated jar and brass accent close-up' }
      ]
    },
    {
      id: 'gg-premium-wedding-999',
      slug: 'premium-wedding-gift-box',
      name: 'Premium Wedding Gift Box',
      category: 'Wedding Hampers',
      categories: ['wedding-gifts', 'return-gifts', 'wedding-hampers', 'personalised-hampers', 'personalised-gifts'],
      price: 999,
      featuredBudget: true,
      featuredWedding: true,
      personalisable: true,
      badge: 'Family Tier',
      shortDesc: 'Layered champagne box with brass urli candle, wildflower honey, spiced cashews, and silk potli.',
      description: 'Crafted for close relatives, bridesmaids, groomsmen, and milestone ceremonies. Balances heritage warmth with quiet modern elegance—from the brass urli soy candle to the hand-tied silk potli.',
      included: [
        'Hand-poured brass urli jasmine soy candle',
        'Wildflower honey jar (150g) & wooden dipper',
        'Pepper-roasted cashews in glass jar (100g)',
        'Champagne raw-silk mini potli with dry fruits',
        'Optional foil-accented personalised message card'
      ],
      packaging: 'Double-walled champagne rigid keepsake box with silk ribbon and protective outer sleeve.',
      bulkMinQty: 10,
      bulkNote: 'Available with custom monogrammed card inserts for family and VIP guest lists.',
      images: [
        { src: 'assets/images/products/premium-wedding-box.webp', alt: 'Premium Wedding Gift Box with brass urli candle, honey jar, cashews, and silk potli' },
        { src: 'assets/images/gallery/detail-potli-craft.webp', alt: 'Silk potli detail inside the wedding collection' },
        { src: 'assets/images/gallery/detail-ribbon-wrapping.webp', alt: 'Ribbon bow and gift tag presentation' }
      ]
    },
    {
      id: 'gg-signature-wedding-1499',
      slug: 'signature-wedding-hamper',
      name: 'Signature Wedding Hamper',
      category: 'Wedding Hampers',
      categories: ['wedding-gifts', 'return-gifts', 'wedding-hampers', 'personalised-hampers', 'personalised-gifts'],
      price: 1499,
      bestseller: false,
      featuredWedding: true,
      personalisable: true,
      badge: 'Signature Tier',
      shortDesc: 'Woven cane & sage-linen tray with brass diya pair, saffron almonds, soy candle, and floral tea.',
      description: 'Our statement wedding gifting hamper for VIP guests, elders, and bridal welcomes. Presented in a handwoven cane tray lined with sage linen, finished with dried botanicals and bespoke couple stationery.',
      included: [
        'Handwoven reusable cane & sage-linen hamper tray',
        'Pair of heirloom brass diyas',
        'Saffron-glazed almonds in glass jar (150g)',
        'Hand-poured ceramic soy candle',
        'Matte sage & brass canister of floral loose-leaf tea',
        'Optional custom letterpress-style card'
      ],
      packaging: 'Hand-wrapped in breathable ivory tulle with a protective outer carton.',
      bulkMinQty: 10,
      bulkNote: 'Coordinated dispatch available across Nimbahera, Chittorgarh, and supported routes.',
      images: [
        { src: 'assets/images/products/signature-wedding-hamper.webp', alt: 'Signature Wedding Hamper woven cane tray with brass diyas, saffron almonds, candle, and tea tin' },
        { src: 'assets/images/gallery/detail-curated-jars.webp', alt: 'Close-up of glass jars and brass diya pairing' },
        { src: 'assets/images/gallery/detail-ribbon-wrapping.webp', alt: 'Champagne ribbon finishing detail' }
      ]
    },

    // --- C. DIWALI & FESTIVAL GIFTS ---
    {
      id: 'gg-mini-festive-299',
      slug: 'mini-festive-gift-box',
      name: 'Mini Festive Gift Box',
      category: 'Diwali Gifts',
      categories: ['festival-gifts', 'diwali-gifts', 'return-gifts', 'wedding-return-gifts', 'corporate-gifting'],
      price: 299,
      bestseller: false,
      featuredWedding: false,
      personalisable: true,
      badge: 'Under ₹399',
      shortDesc: 'Compact festive box with two brass-lined diyas and roasted almond pouch.',
      description: 'An approachable, graceful Diwali and festive token for neighbours, colleagues, and community gatherings. Pairs warm festive lighting with crisp roasted almonds.',
      included: [
        '2 hammered brass-finish festive diyas',
        '80g roasted salted almonds pouch',
        'Festive greeting sleeve with optional custom name space'
      ],
      packaging: 'Muted terracotta & warm ivory box with soft gold border.',
      bulkMinQty: 25,
      bulkNote: 'Well-suited for festive team drops and family gatherings.',
      images: [
        { src: 'assets/images/products/mini-festive-box.webp', alt: 'Mini Festive Gift Box with brass diyas and floral accents' },
        { src: 'assets/images/gallery/detail-diya-brass.webp', alt: 'Traditional festive diya glow detail' },
        { src: 'assets/images/gallery/detail-ribbon-wrapping.webp', alt: 'Ribbon and custom festive card wrapping' }
      ]
    },
    {
      id: 'gg-diwali-celebration-699',
      slug: 'diwali-celebration-hamper',
      name: 'Diwali Celebration Hamper',
      category: 'Diwali Gifts',
      categories: ['festival-gifts', 'diwali-gifts', 'personalised-hampers', 'personalised-gifts', 'corporate-gifting'],
      price: 699,
      featuredBudget: true,
      featuredWedding: false,
      personalisable: true,
      badge: 'Festive Hamper',
      shortDesc: 'Terracotta diyas, roasted pistachios jar, embossed festive mithai tin, and warm accents.',
      description: 'Captures the warmth of Diwali without clutter. Inside a champagne box sit handcrafted terracotta diyas, crunchy pistachios, and an embossed gold tin of dry-fruit sweets.',
      included: [
        '4 handcrafted terracotta diyas',
        'Roasted salted pistachios jar (100g)',
        'Embossed gold tin of dry-fruit sweets (150g)',
        'Optional personalised Diwali wishes card'
      ],
      packaging: 'Warm ivory & soft gold rigid box with protective inner dividers.',
      bulkMinQty: 20,
      bulkNote: 'Custom greeting sleeves and business branding available for bulk Diwali orders.',
      images: [
        { src: 'assets/images/products/diwali-celebration-hamper.webp', alt: 'Diwali Celebration Hamper with lit terracotta diyas, nut jars, and embossed gold tin' },
        { src: 'assets/images/gallery/detail-diya-brass.webp', alt: 'Close-up of handcrafted terracotta diyas' },
        { src: 'assets/images/gallery/detail-ribbon-wrapping.webp', alt: 'Warm ribbon and gift tag detail' }
      ]
    },
    {
      id: 'gg-premium-diwali-999',
      slug: 'premium-diwali-hamper',
      name: 'Premium Diwali Hamper',
      category: 'Diwali Gifts',
      categories: ['festival-gifts', 'diwali-gifts', 'personalised-hampers', 'personalised-gifts', 'corporate-gifting'],
      price: 999,
      featuredBudget: true,
      featuredWedding: false,
      personalisable: true,
      badge: 'Festive Luxe',
      shortDesc: 'Sage & gold Diwali box with brass diya stand, two gourmet nut jars, brittle tin, and jasmine candle.',
      description: 'Our signature festive curation blending sage linen sophistication with warm brass accents. Designed for cherished family visits, clients, and Diwali gifting.',
      included: [
        'Hammered brass diya with stand',
        'Almond & cashew nut jars (2 x 100g)',
        'Cardamom almond brittle tin (120g)',
        'Cream ceramic jasmine soy candle',
        'Optional customised festive greeting card'
      ],
      packaging: 'Sage-green & gold magnetic rigid box with custom ribbon.',
      bulkMinQty: 15,
      bulkNote: 'Custom branded belly bands available for corporate & family bulk lists.',
      images: [
        { src: 'assets/images/products/premium-diwali-hamper.webp', alt: 'Premium Diwali Hamper in sage and gold box with brass diya stand and nut jars' },
        { src: 'assets/images/gallery/detail-diya-brass.webp', alt: 'Lit festive diya and warm evening glow' },
        { src: 'assets/images/gallery/detail-curated-jars.webp', alt: 'Glass nut jars and brass detailing' }
      ]
    },
    {
      id: 'gg-signature-festival-1499',
      slug: 'signature-festival-box',
      name: 'Signature Festival Box',
      category: 'Diwali Gifts',
      categories: ['festival-gifts', 'diwali-gifts', 'personalised-hampers', 'personalised-gifts', 'corporate-gifting'],
      price: 1499,
      bestseller: false,
      featuredWedding: false,
      personalisable: true,
      badge: 'Grand Edition',
      shortDesc: 'Elevated champagne chest with brass diya duo, gourmet dry fruits, brittle, and ceramic candle.',
      description: 'Created for grand festive exchanges when you want every detail to feel considered. Combines keepsake brassware with generous jars of roasted nuts and artisanal confections.',
      included: [
        'Brass diya stand & tealight duo',
        '2 glass jars of saffron almonds & masala cashews (150g each)',
        'Artisanal pistachio brittle tin (150g)',
        'Hand-poured ceramic sandalwood-jasmine candle',
        'Optional personalised message card'
      ],
      packaging: 'Heavyweight champagne linen keepsake box with gold trim and ribbon.',
      bulkMinQty: 10,
      bulkNote: 'Advance enquiries recommended ahead of Diwali week for custom sleeves.',
      images: [
        { src: 'assets/images/products/signature-festival-box.webp', alt: 'Signature Festival Box with brass diya stand, gourmet nut jars, and ceramic candle' },
        { src: 'assets/images/gallery/detail-diya-brass.webp', alt: 'Brass festive diya styling detail' },
        { src: 'assets/images/gallery/detail-ribbon-wrapping.webp', alt: 'Luxury ribbon wrapping and tag detail' }
      ]
    },

    // --- D. RAKHI GIFTS ---
    {
      id: 'gg-rakhi-choc-249',
      slug: 'rakhi-and-chocolate-box',
      name: 'Rakhi & Chocolate Box',
      category: 'Rakhi Gifts',
      categories: ['festival-gifts', 'rakhi-gifts', 'personalised-hampers', 'personalised-gifts'],
      price: 249,
      bestseller: false,
      featuredWedding: false,
      personalisable: true,
      badge: 'Under ₹399',
      shortDesc: 'Cotton-thread pearl rakhi, two craft dark chocolate bars, and a traditional roli-chawal dish.',
      description: 'Sweet, minimalist, and easy to send across cities. Features a handcrafted cotton-thread and gold-pearl rakhi paired with small-batch dark chocolates and a traditional roli dish.',
      included: [
        'Handcrafted cotton-thread & pearl rakhi',
        '2 craft dark chocolate bars (45g each)',
        'Traditional roli & chawal vial set',
        'Optional personalised sibling note card'
      ],
      packaging: 'Compact warm-ivory keepsake box tied with a sage ribbon.',
      bulkMinQty: 15,
      bulkNote: 'Available for single sibling gifts and extended family Rakhi orders.',
      images: [
        { src: 'assets/images/products/rakhi-chocolate-box.webp', alt: 'Rakhi and Chocolate Box with braided pearl rakhi, dark chocolate, and roli dish' },
        { src: 'assets/images/gallery/detail-ribbon-wrapping.webp', alt: 'Sage and champagne ribbon wrapping detail' },
        { src: 'assets/images/gallery/detail-curated-jars.webp', alt: 'Artisanal gifting assortment detail' }
      ]
    },
    {
      id: 'gg-rakhi-dryfruit-399',
      slug: 'rakhi-dry-fruit-hamper',
      name: 'Rakhi Dry Fruit Hamper',
      category: 'Rakhi Gifts',
      categories: ['festival-gifts', 'rakhi-gifts', 'personalised-hampers', 'personalised-gifts'],
      price: 399,
      bestseller: false,
      featuredWedding: false,
      personalisable: true,
      badge: 'Under ₹399',
      shortDesc: 'Artisanal rakhi, spiced cashew glass jar, brushed-gold snack tin, and roli-chawal holder.',
      description: 'A wholesome sibling hamper balancing tradition and clean snacking. Houses a handcrafted thread rakhi alongside glazed cashews and almonds in a keepsake linen box.',
      included: [
        'Artisanal thread & pearl rakhi',
        'Glazed almonds & spiced cashews jar (100g)',
        'Roli-chawal brass-accented holder',
        'Optional customised Raksha Bandhan message card'
      ],
      packaging: 'Cream linen rigid box with sage satin ribbon.',
      bulkMinQty: 15,
      bulkNote: 'Optional sibling name tags included on request.',
      images: [
        { src: 'assets/images/products/rakhi-dry-fruit-hamper.webp', alt: 'Rakhi Dry Fruit Hamper with artisanal rakhi, cashew jar, and gold tin' },
        { src: 'assets/images/gallery/detail-potli-craft.webp', alt: 'Traditional festive craft detailing' },
        { src: 'assets/images/gallery/detail-ribbon-wrapping.webp', alt: 'Custom ribbon and card finish' }
      ]
    },
    {
      id: 'gg-premium-rakhi-699',
      slug: 'premium-rakhi-hamper',
      name: 'Premium Rakhi Hamper',
      category: 'Rakhi Gifts',
      categories: ['festival-gifts', 'rakhi-gifts', 'personalised-hampers', 'personalised-gifts'],
      price: 699,
      bestseller: false,
      featuredWedding: false,
      personalisable: true,
      badge: 'Sibling Special',
      shortDesc: 'Two artisanal rakhis, almond-brittle tin, spiced cashews jar, amber soy candle, and roli holder.',
      description: 'A generous keepsake box for brothers, bhabhis, and cherished cousins. Curated with artisanal treats, an amber jar candle, and traditional roli-chawal essentials.',
      included: [
        '2 handcrafted rakhis (bhaiya & bhabhi / twin set)',
        'Spiced cashews glass jar (100g)',
        'Almond brittle brushed-gold tin (100g)',
        'Amber glass vanilla-vetiver soy candle',
        'Brass-finish roli-chawal dish & optional card'
      ],
      packaging: 'Warm cream linen rigid keepsake box with gold ribbon tie.',
      bulkMinQty: 10,
      bulkNote: 'Available for family dispatch across Rajasthan and pan-India courier routes.',
      images: [
        { src: 'assets/images/products/premium-rakhi-hamper.webp', alt: 'Premium Rakhi Hamper with two rakhis, amber candle, cashew jar, and roli holder' },
        { src: 'assets/images/gallery/detail-ribbon-wrapping.webp', alt: 'Warm ribbon and gift tag wrapping' },
        { src: 'assets/images/gallery/detail-curated-jars.webp', alt: 'Gourmet nut jar detail' }
      ]
    },

    // --- E. PERSONALISED & F. BIRTHDAY / ANNIVERSARY GIFTS ---
    {
      id: 'gg-birthday-box-499',
      slug: 'birthday-gift-box',
      name: 'Birthday Gift Box',
      category: 'Birthday & Anniversary Gifts',
      categories: ['personalised-hampers', 'personalised-gifts', 'birthday-anniversary'],
      price: 499,
      featuredBudget: true,
      featuredWedding: false,
      personalisable: true,
      badge: 'Personalised',
      shortDesc: 'Amber soy candle, terracotta butter-cookie tin, dried lavender bundle, and custom birthday card.',
      description: 'Warm, celebratory, and personal without feeling overdone. Combines an amber-glass vanilla bergamot candle, crisp cardamom butter cookies, and dried lavender wrapped with an optional recipient name tag.',
      included: [
        'Amber-glass vanilla & bergamot soy candle (120g)',
        'Terracotta tin of artisanal cardamom butter cookies',
        'Dried lavender accent bundle',
        'Optional customised birthday name tag & note'
      ],
      packaging: 'Champagne-beige rigid box tied with a champagne satin ribbon.',
      bulkMinQty: 10,
      bulkNote: 'Available for milestone birthday favours and team birthday gifting.',
      images: [
        { src: 'assets/images/products/birthday-gift-box.webp', alt: 'Birthday Gift Box with amber candle, terracotta cookie tin, and dried lavender' },
        { src: 'assets/images/gallery/detail-ribbon-wrapping.webp', alt: 'Champagne satin ribbon and personalised gift tag' },
        { src: 'assets/images/gallery/detail-curated-jars.webp', alt: 'Curated lifestyle gifting details' }
      ]
    },
    {
      id: 'gg-anniversary-999',
      slug: 'anniversary-hamper',
      name: 'Anniversary Hamper',
      category: 'Birthday & Anniversary Gifts',
      categories: ['personalised-hampers', 'personalised-gifts', 'birthday-anniversary', 'wedding-gifts', 'wedding-hampers'],
      price: 999,
      bestseller: false,
      featuredWedding: false,
      personalisable: true,
      badge: 'Couple Keepsake',
      shortDesc: 'Brass urli candle, wildflower honey, spiced cashews, silk potli, and optional couple card.',
      description: 'Celebrate shared years with quiet elegance. Curated around slow mornings and warm evenings—featuring wildflower honey, spiced cashews, a hand-poured brass candle, and optional couple initials.',
      included: [
        'Brass urli scented candle',
        'Wildflower honey jar with wooden dipper',
        'Roasted spiced cashews glass jar',
        'Ivory raw-silk keepsake potli',
        'Optional personalised couple monogram card'
      ],
      packaging: 'Layered champagne keepsake box with ribbon finish.',
      bulkMinQty: 10,
      bulkNote: 'Suited for 25th and 50th anniversary celebration return favours.',
      images: [
        { src: 'assets/images/products/anniversary-hamper.webp', alt: 'Anniversary Hamper with brass candle, honey jar, cashews, and silk potli' },
        { src: 'assets/images/gallery/detail-potli-craft.webp', alt: 'Raw-silk potli craft detail' },
        { src: 'assets/images/gallery/detail-ribbon-wrapping.webp', alt: 'Ribbon and custom monogram card detail' }
      ]
    },
    {
      id: 'gg-housewarming-799',
      slug: 'housewarming-gift-box',
      name: 'Housewarming Gift Box',
      category: 'Personalised Gifts',
      categories: ['personalised-hampers', 'personalised-gifts', 'return-gifts', 'wedding-return-gifts'],
      price: 799,
      bestseller: false,
      featuredWedding: false,
      personalisable: true,
      badge: 'Griha Pravesha',
      shortDesc: 'Brass diya pair, botanical soy candle, floral tea canister, and saffron almonds in a cane tray.',
      description: 'Designed for Griha Pravesha and new-home welcomes. Brings together warm brass light, calming home fragrance, and hospitality treats inside a reusable woven cane tray.',
      included: [
        'Reusable woven cane & sage-linen tray',
        'Pair of handcrafted brass diyas',
        'Ceramic botanical soy candle',
        'Sage-and-brass floral tea canister',
        'Optional customised housewarming card'
      ],
      packaging: 'Wrapped cleanly with natural ribbon and optional family name tag.',
      bulkMinQty: 10,
      bulkNote: 'Suited for Griha Pravesha return gifts and new-home welcomes.',
      images: [
        { src: 'assets/images/products/housewarming-gift-box.webp', alt: 'Housewarming Gift Box with cane tray, brass diyas, candle, and tea canister' },
        { src: 'assets/images/gallery/detail-diya-brass.webp', alt: 'Brass diya styling detail' },
        { src: 'assets/images/gallery/detail-ribbon-wrapping.webp', alt: 'Linen gift tag and bow detail' }
      ]
    },

    // --- G. CORPORATE GIFTING ---
    {
      id: 'gg-corporate-exec-1299',
      slug: 'executive-desk-coffee-hamper',
      name: 'Executive Desk & Coffee Hamper',
      category: 'Corporate Gifting',
      categories: ['corporate-gifting', 'personalised-hampers', 'personalised-gifts'],
      price: 1299,
      featuredBudget: true,
      featuredWedding: false,
      personalisable: true,
      badge: 'Corporate Pick',
      shortDesc: 'Matte sage linen notebook, brass-accented pen, roasted coffee tin, and stoneware mug.',
      description: 'Built for team onboarding kits and thoughtful client appreciation. Clean monochrome-earth aesthetics with subtle branding space on the sleeve and card—never loud or promotional.',
      included: [
        'Matte sage linen hardcover A5 notebook',
        'Weighted brass-accented rollerball pen',
        'Specialty roast coffee tin (100g)',
        'Glazed speckled stoneware coffee mug',
        'Optional company welcome or appreciation card'
      ],
      packaging: 'Kraft-ivory rigid presentation box with customisable corporate belly band.',
      bulkMinQty: 15,
      bulkNote: 'Volume pricing & subtle custom sleeve options available from 15+ kits.',
      images: [
        { src: 'assets/images/products/corporate-executive-hamper.webp', alt: 'Executive Desk and Coffee Hamper with sage notebook, brass pen, coffee tin, and ceramic mug' },
        { src: 'assets/images/gallery/detail-ribbon-wrapping.webp', alt: 'Custom ribbon and card packaging detail' },
        { src: 'assets/images/gallery/detail-curated-jars.webp', alt: 'Curated gourmet coffee and nut add-on view' }
      ]
    },
    {
      id: 'gg-corporate-festive-1799',
      slug: 'artisan-corporate-celebration-box',
      name: 'Artisan Corporate Celebration Box',
      category: 'Corporate Gifting',
      categories: ['corporate-gifting', 'festival-gifts', 'diwali-gifts', 'personalised-hampers', 'personalised-gifts'],
      price: 1799,
      bestseller: false,
      featuredWedding: false,
      personalisable: true,
      badge: 'Executive Suite',
      shortDesc: 'Flagship ₹1,799 celebration hamper with brass keepsake, silk potlis, and gourmet dry fruits.',
      description: 'Elevated gifting for leadership, annual milestones, and festive client dispatches. Combines brass keepsakes, raw-silk potlis of dry fruits, and optional co-branded stationery.',
      included: [
        'Brass keepsake box & pair of brass diyas',
        'Twin ivory & terracotta silk potlis with roasted almonds & pistachios',
        'Wildflower honey & spice jar pairing',
        'Optional custom co-branded greeting card'
      ],
      packaging: 'Rigid presentation box with satin ribbon and protective outer mailer option.',
      bulkMinQty: 10,
      bulkNote: 'Available for office deliveries and multi-location corporate dispatches where supported.',
      images: [
        { src: 'assets/images/products/corporate-festive-box.webp', alt: 'Artisan Corporate Celebration Box with silk potlis and brass keepsake box' },
        { src: 'assets/images/gallery/detail-potli-craft.webp', alt: 'Raw-silk and organza potli finishing' },
        { src: 'assets/images/gallery/detail-diya-brass.webp', alt: 'Brass accent styling detail' }
      ]
    }
  ];

  const OCCASIONS = [
    {
      title: 'Wedding Return Gifts',
      subtitle: 'Starting ₹249',
      href: 'return-gifts.html',
      image: 'assets/images/occasions/return-gifts.webp',
      alt: 'Ivory and terracotta silk return gift potlis with brass keepsake box'
    },
    {
      title: 'Wedding Hampers',
      subtitle: 'Room & VIP Hampers',
      href: 'wedding-gifts.html',
      image: 'assets/images/occasions/wedding-hampers.webp',
      alt: 'Sage and ivory wedding guest welcome hamper with tea tin and brass votive'
    },
    {
      title: 'Diwali Gifts',
      subtitle: 'Festive Curations',
      href: 'festival-gifts.html#diwali',
      image: 'assets/images/occasions/diwali-gifts.webp',
      alt: 'Diwali gift box with handcrafted terracotta diyas, nuts, and gold mithai tin'
    },
    {
      title: 'Rakhi Gifts',
      subtitle: 'From ₹249',
      href: 'festival-gifts.html#rakhi',
      image: 'assets/images/occasions/rakhi-gifts.webp',
      alt: 'Minimal Rakhi gift hamper with handcrafted pearl rakhi and dark chocolates'
    },
    {
      title: 'Birthday & Anniversary',
      subtitle: 'Personalised Boxes',
      href: 'personalised-hampers.html#birthday-anniversary',
      image: 'assets/images/occasions/birthday-anniversary.webp',
      alt: 'Warm beige birthday and anniversary hamper with candle and cookie tin'
    },
    {
      title: 'Corporate Gifts',
      subtitle: 'Team & Client Kits',
      href: 'corporate-gifting.html',
      image: 'assets/images/occasions/corporate-gifts.webp',
      alt: 'Minimal corporate desk hamper with sage linen notebook, coffee tin, and mug'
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
