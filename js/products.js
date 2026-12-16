/**
 * Gifting Gesture — Central Data-Driven Product Catalogue
 * --------------------------------------------------------------------------
 * Add, remove, or edit hampers in PRODUCTS below. All category pages,
 * homepage sections, search, quick-view, and product detail pages read from
 * this single source of truth.
 */
window.GIFTING_DATA = (() => {
  const PACKAGING_COLORS = [
    'Champagne Beige & Gold',
    'Sage Green & Ivory',
    'Muted Terracotta & Cream',
    'Warm Ivory Minimal'
  ];

  const PRODUCTS = [
    // --- WEDDING RETURN GIFTS (6) ---
    {
      id: 'gg-potli-249',
      slug: 'elegant-dry-fruit-potli',
      name: 'Elegant Dry Fruit Potli',
      category: 'Wedding Return Gifts',
      categories: ['wedding-gifts', 'return-gifts', 'personalised-hampers'],
      price: 249,
      bestseller: true,
      featuredWedding: true,
      personalisable: true,
      badge: 'Wedding Favourite',
      shortDesc: 'Ivory raw-silk drawstring potli filled with handpicked roasted almonds and cashews.',
      description: 'Thoughtfully crafted for marriage return gifting and Haldi/Mehendi favours. Each ivory raw-silk potli features delicate gold gotta edging, pearl tassels, and a sealed food-grade pouch of premium roasted California almonds and whole Goa cashews.',
      included: [
        'Hand-stitched ivory raw-silk drawstring potli (reusable)',
        '100g roasted California almonds & whole cashews in vacuum pouch',
        'Customised couple monogram / thank-you keepsake tag'
      ],
      packaging: 'Individually tucked into protective tissue sleeves with optional custom couple name tag and ribbon tint.',
      bulkMinQty: 25,
      bulkNote: 'Tiered wedding pricing available from 50+ potlis with custom printed couple tags.',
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
      categories: ['wedding-gifts', 'return-gifts', 'festival-gifts', 'personalised-hampers'],
      price: 399,
      bestseller: true,
      featuredWedding: true,
      personalisable: true,
      badge: 'Under ₹399',
      shortDesc: 'Pair of hammered brass diyas presented in a champagne-beige keepsake box.',
      description: 'A timeless Indian return gift designed to light up your guests’ homes long after the celebrations. Houses two solid hammered brass diyas cushioned in shredded cream paper, wrapped with a personalised belly band.',
      included: [
        '2 solid hammered brass diyas (45g each)',
        'Cotton wicks & cardamom tealight accent',
        'Champagne-beige rigid box with personalised belly band'
      ],
      packaging: 'Rigid 1200 GSM champagne paperboard box finished with a satin ribbon or custom wedding sleeve.',
      bulkMinQty: 25,
      bulkNote: 'Popular for Engagement, Sangeet, and South Indian Muhurtham return gifting.',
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
      categories: ['wedding-gifts', 'return-gifts', 'personalised-hampers', 'corporate-gifting'],
      price: 499,
      bestseller: true,
      featuredWedding: true,
      personalisable: true,
      badge: 'Bestseller',
      shortDesc: 'Two airtight glass jars of spiced almonds and salted pistachios in a sage keepsake sleeve.',
      description: 'Clean, contemporary, and deeply appreciated by every age group. Two reusable glass jars with brushed brass lids filled with saffron-cardamom almonds and lightly salted pistachios, nestled inside a sage-linen gift box.',
      included: [
        '100g saffron-cardamom roasted almonds in glass jar',
        '100g lightly salted Iranian pistachios in glass jar',
        'Sage-green & ivory presentation box with custom card'
      ],
      packaging: 'Foam-partitioned sage linen box ensuring safe transport across Bengaluru and Karnataka.',
      bulkMinQty: 20,
      bulkNote: 'Custom jar lid stickers with wedding date & initials included for 50+ boxes.',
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
      category: 'Wedding Return Gifts',
      categories: ['wedding-gifts', 'return-gifts', 'personalised-hampers'],
      price: 699,
      bestseller: true,
      featuredWedding: true,
      personalisable: true,
      badge: 'Curated Hit',
      shortDesc: 'A balanced wedding guest hamper with artisanal loose-leaf tea, wildflower honey, and a brass votive.',
      description: 'Designed as an inviting room welcome hamper or elevated return gift. Combines Bengaluru-sourced floral honey, rose-cardamom tea tin, and a hammered brass votive inside a sage-and-cream linen box.',
      included: [
        'Artisanal rose-cardamom black tea tin (50g)',
        'Coorg wildflower honey glass jar (120g) with wooden dipper',
        'Hammered brass tealight votive',
        'Personalised welcome or thank-you insert'
      ],
      packaging: 'Textured sage-linen magnetic box tied with a champagne satin ribbon.',
      bulkMinQty: 15,
      bulkNote: 'Ideal for destination wedding hotel room welcomes and close-family return gifts.',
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
      category: 'Wedding Return Gifts',
      categories: ['wedding-gifts', 'return-gifts', 'personalised-hampers'],
      price: 999,
      bestseller: true,
      featuredWedding: true,
      personalisable: true,
      badge: 'Family Favourite',
      shortDesc: 'Layered champagne box featuring a brass urli candle, Coorg honey, spiced cashews, and silk potli.',
      description: 'Crafted for close relatives, bridesmaids, groomsmen, and milestone ceremonies. Every element balances heritage warmth with quiet modern luxury—from the brass urli soy candle to the hand-tied silk potli.',
      included: [
        'Hand-poured brass urli jasmine soy candle',
        'Coorg forest honey jar (150g) & wooden dipper',
        'Pepper-roasted cashews in glass jar (100g)',
        'Champagne raw-silk mini potli with dry fruits',
        'Foil-accented personalised message card'
      ],
      packaging: 'Double-walled champagne rigid keepsake box with silk ribbon and protective outer sleeve.',
      bulkMinQty: 10,
      bulkNote: 'Available with custom monogrammed wax seal for orders of 30+ hampers.',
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
      category: 'Wedding Return Gifts',
      categories: ['wedding-gifts', 'return-gifts', 'personalised-hampers'],
      price: 1499,
      bestseller: false,
      featuredWedding: true,
      personalisable: true,
      badge: 'Signature Tier',
      shortDesc: 'Woven cane & sage-linen tray featuring brass diya pair, saffron almonds, soy candle, and herbal tea.',
      description: 'Our statement wedding gifting piece for VIP guests, elders, and bridal trousseaus. Presented in a handwoven cane tray lined with sage linen, finished with fresh-look botanicals and bespoke couple stationery.',
      included: [
        'Handwoven reusable cane & sage-linen hamper tray',
        'Pair of heirloom brass diyas',
        'Saffron-glazed almonds in glass apothecary jar (150g)',
        'Hand-poured ceramic soy candle (sandalwood & neroli)',
        'Matte sage & brass canister of Darjeeling floral tea',
        'Bespoke letterpress-style personalised card'
      ],
      packaging: 'Hand-wrapped in breathable ivory tulle or rigid outer presentation carton for safe transit.',
      bulkMinQty: 10,
      bulkNote: 'Dedicated gifting coordinator assigned for Bengaluru & Karnataka wedding venue delivery.',
      images: [
        { src: 'assets/images/products/signature-wedding-hamper.webp', alt: 'Signature Wedding Hamper woven cane tray with brass diyas, saffron almonds, candle, and tea tin' },
        { src: 'assets/images/gallery/detail-curated-jars.webp', alt: 'Close-up of glass jars and brass diya pairing' },
        { src: 'assets/images/gallery/detail-ribbon-wrapping.webp', alt: 'Champagne ribbon finishing detail' }
      ]
    },

    // --- FESTIVAL GIFTS (4) ---
    {
      id: 'gg-mini-festive-299',
      slug: 'mini-festive-gift-box',
      name: 'Mini Festive Gift Box',
      category: 'Festival Gifts',
      categories: ['festival-gifts', 'return-gifts', 'corporate-gifting'],
      price: 299,
      bestseller: false,
      featuredWedding: false,
      personalisable: true,
      badge: 'Under ₹399',
      shortDesc: 'Compact festive box with two brass-lined diyas and roasted almond pouch.',
      description: 'An approachable, graceful Diwali and Navratri token for neighbours, colleagues, and community gatherings. Pairs warm festive lighting with crisp roasted almonds.',
      included: [
        '2 hammered brass-finish festive diyas',
        '80g roasted salted almonds pouch',
        'Festive greeting sleeve with custom name space'
      ],
      packaging: 'Muted terracotta & warm ivory tuck box with gold foil border.',
      bulkMinQty: 25,
      bulkNote: 'Ideal for corporate Diwali desk drops and apartment celebrations.',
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
      category: 'Festival Gifts',
      categories: ['festival-gifts', 'personalised-hampers', 'corporate-gifting'],
      price: 699,
      bestseller: true,
      featuredWedding: false,
      personalisable: true,
      badge: 'Festive Bestseller',
      shortDesc: 'Terracotta diyas, roasted pistachios jar, embossed festive mithai tin, and warm lighting accents.',
      description: 'Captures the glow of Diwali without clutter. Inside a warm champagne box sit hand-painted terracotta diyas, crunchy pistachios, and an embossed gold tin of artisanal dry-fruit barfi bites.',
      included: [
        '4 handcrafted terracotta diyas',
        'Roasted salted pistachios jar (100g)',
        'Embossed gold tin of artisanal dry-fruit sweets (150g)',
        'Personalised Diwali wishes card'
      ],
      packaging: 'Warm ivory & soft gold rigid box with protective inner dividers.',
      bulkMinQty: 20,
      bulkNote: 'Company logo sleeve and team message insert available for bulk Diwali orders.',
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
      category: 'Festival Gifts',
      categories: ['festival-gifts', 'personalised-hampers', 'corporate-gifting'],
      price: 999,
      bestseller: true,
      featuredWedding: false,
      personalisable: true,
      badge: 'Festive Luxe',
      shortDesc: 'Sage & gold Diwali box with brass diya stand, two gourmet nut jars, brittle tin, and jasmine candle.',
      description: 'Our signature festive curation blending sage linen sophistication with warm festive brass. Designed for cherished family visits, key clients, and milestone Diwali gifting.',
      included: [
        'Hammered brass diya with stand',
        'Almond & cashew gourmet nut jars (2 x 100g)',
        'Cardamom almond brittle tin (120g)',
        'Cream ceramic jasmine soy candle',
        'Customised festive greeting card'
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
      category: 'Festival Gifts',
      categories: ['festival-gifts', 'personalised-hampers', 'corporate-gifting'],
      price: 1499,
      bestseller: false,
      featuredWedding: false,
      personalisable: true,
      badge: 'Grand Edition',
      shortDesc: 'Elevated champagne chest with heirloom brass diya duo, gourmet dry fruits, brittle, and ceramic candle.',
      description: 'Created for grand festive exchanges when you want every detail to feel considered. Combines keepsake brassware with generous jars of slow-roasted nuts and artisanal confections.',
      included: [
        'Heirloom brass diya stand & tealight duo',
        '2 large glass jars of saffron almonds & masala cashews (150g each)',
        'Artisanal pistachio brittle tin (150g)',
        'Hand-poured ceramic sandalwood-jasmine candle',
        'Personalised wax-sealed message card'
      ],
      packaging: 'Heavyweight champagne linen keepsake box with gold trim and ribbon.',
      bulkMinQty: 10,
      bulkNote: 'Pre-bookings open for Diwali corporate and family dispatches across Karnataka.',
      images: [
        { src: 'assets/images/products/signature-festival-box.webp', alt: 'Signature Festival Box with brass diya stand, gourmet nut jars, and ceramic candle' },
        { src: 'assets/images/gallery/detail-diya-brass.webp', alt: 'Brass festive diya styling detail' },
        { src: 'assets/images/gallery/detail-ribbon-wrapping.webp', alt: 'Luxury ribbon wrapping and tag detail' }
      ]
    },

    // --- RAKHI GIFTS (3) ---
    {
      id: 'gg-rakhi-choc-249',
      slug: 'rakhi-and-chocolate-box',
      name: 'Rakhi & Chocolate Box',
      category: 'Rakhi Gifts',
      categories: ['festival-gifts', 'personalised-hampers'],
      price: 249,
      bestseller: false,
      featuredWedding: false,
      personalisable: true,
      badge: 'Under ₹399',
      shortDesc: 'Cotton-thread pearl rakhi, two craft dark chocolate bars, and a traditional roli-chawal dish.',
      description: 'Sweet, minimalist, and easy to ship across cities. Features an artisanal cotton-thread and gold-pearl rakhi paired with small-batch dark chocolates and a brass-toned roli dish.',
      included: [
        'Handcrafted cotton-thread & gold-pearl rakhi',
        '2 craft single-origin dark chocolate bars (45g each)',
        'Traditional roli & chawal vial set',
        'Personalised sibling note card'
      ],
      packaging: 'Compact warm-ivory keepsake box tied with a sage ribbon.',
      bulkMinQty: 15,
      bulkNote: 'Pan-India courier dispatch ready with protective insulated sleeve.',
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
      categories: ['festival-gifts', 'personalised-hampers'],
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
        'Customised Raksha Bandhan message card'
      ],
      packaging: 'Cream linen rigid box with sage satin ribbon.',
      bulkMinQty: 15,
      bulkNote: 'Custom sibling name tags included at no additional charge.',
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
      categories: ['festival-gifts', 'personalised-hampers'],
      price: 699,
      bestseller: false,
      featuredWedding: false,
      personalisable: true,
      badge: 'Sibling Special',
      shortDesc: 'Two artisanal rakhis, almond-brittle tin, spiced cashews jar, amber soy candle, and roli holder.',
      description: 'A generous keepsake box for brothers, bhabhis, and cherished cousins. Curated with artisanal treats, an amber apothecary candle, and traditional roli-chawal essentials.',
      included: [
        '2 handcrafted rakhis (bhaiya & bhabhi / twin set)',
        'Spiced cashews glass jar (100g)',
        'Almond brittle brushed-gold tin (100g)',
        'Amber glass vanilla-vetiver soy candle',
        'Brass roli-chawal dish & personalised card'
      ],
      packaging: 'Warm cream linen rigid keepsake box with gold ribbon tie.',
      bulkMinQty: 10,
      bulkNote: 'Multi-address dispatch support available across Bengaluru and major Indian cities.',
      images: [
        { src: 'assets/images/products/premium-rakhi-hamper.webp', alt: 'Premium Rakhi Hamper with two rakhis, amber candle, cashew jar, and roli holder' },
        { src: 'assets/images/gallery/detail-ribbon-wrapping.webp', alt: 'Warm ribbon and gift tag wrapping' },
        { src: 'assets/images/gallery/detail-curated-jars.webp', alt: 'Gourmet nut jar detail' }
      ]
    },

    // --- PERSONALISED & OCCASION GIFTS (3) ---
    {
      id: 'gg-birthday-box-499',
      slug: 'birthday-gift-box',
      name: 'Birthday Gift Box',
      category: 'Personalised Gifts',
      categories: ['personalised-hampers'],
      price: 499,
      bestseller: true,
      featuredWedding: false,
      personalisable: true,
      badge: 'Personalised',
      shortDesc: 'Amber soy candle, terracotta butter-cookie tin, dried lavender bundle, and custom birthday card.',
      description: 'Warm, celebratory, and personal without feeling overdone. Combines an amber-glass vanilla bergamot candle, crisp butter cookies, and dried lavender wrapped with the recipient’s name on the sleeve.',
      included: [
        'Amber-glass vanilla & bergamot soy candle (120g)',
        'Terracotta tin of artisanal cardamom butter cookies',
        'Dried lavender accent bundle',
        'Customised birthday name tag & handwritten-style note'
      ],
      packaging: 'Champagne-beige rigid box tied with a champagne satin ribbon.',
      bulkMinQty: 10,
      bulkNote: 'Available for milestone birthday return favours and team birthday gifting.',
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
      category: 'Personalised Gifts',
      categories: ['personalised-hampers', 'wedding-gifts'],
      price: 999,
      bestseller: false,
      featuredWedding: false,
      personalisable: true,
      badge: 'Couple Keepsake',
      shortDesc: 'Brass urli candle, Coorg wildflower honey, spiced cashews, silk potli, and custom couple card.',
      description: 'Celebrate shared years with quiet elegance. Curated around slow mornings and warm evenings—featuring artisanal honey, spiced cashews, a hand-poured brass candle, and personalised couple initials.',
      included: [
        'Brass urli scented candle',
        'Coorg wildflower honey jar with wooden dipper',
        'Roasted spiced cashews glass jar',
        'Ivory raw-silk keepsake potli',
        'Personalised couple monogram card'
      ],
      packaging: 'Layered champagne keepsake box with wax-seal option.',
      bulkMinQty: 10,
      bulkNote: 'Popular for 25th/50th anniversary celebration return favours.',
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
      categories: ['personalised-hampers', 'return-gifts'],
      price: 799,
      bestseller: false,
      featuredWedding: false,
      personalisable: true,
      badge: 'Griha Pravesha',
      shortDesc: 'Brass diya pair, botanical soy candle, floral tea canister, and saffron almonds in a cane tray.',
      description: 'Designed for Griha Pravesha and new-home welcomes across Bengaluru. Brings together sacred brass light, calming home fragrance, and warm hospitality treats inside a reusable woven cane tray.',
      included: [
        'Reusable woven cane & sage-linen tray',
        'Pair of handcrafted brass diyas',
        'Ceramic botanical soy candle',
        'Sage-and-brass floral tea canister',
        'Customised housewarming blessing card'
      ],
      packaging: 'Wrapped cleanly with natural ribbon and custom family name tag.',
      bulkMinQty: 10,
      bulkNote: 'Also suited for builder handover welcomes and Griha Pravesha return gifts.',
      images: [
        { src: 'assets/images/products/housewarming-gift-box.webp', alt: 'Housewarming Gift Box with cane tray, brass diyas, candle, and tea canister' },
        { src: 'assets/images/gallery/detail-diya-brass.webp', alt: 'Brass diya styling detail' },
        { src: 'assets/images/gallery/detail-ribbon-wrapping.webp', alt: 'Linen gift tag and bow detail' }
      ]
    },

    // --- CORPORATE GIFTING (2) ---
    {
      id: 'gg-corporate-exec-1299',
      slug: 'executive-desk-coffee-hamper',
      name: 'Executive Desk & Coffee Hamper',
      category: 'Corporate Gifting',
      categories: ['corporate-gifting', 'personalised-hampers'],
      price: 1299,
      bestseller: true,
      featuredWedding: false,
      personalisable: true,
      badge: 'Corporate Pick',
      shortDesc: 'Matte sage linen notebook, brass-accented pen, Chikmagalur coffee tin, and speckled ceramic mug.',
      description: 'Built for Bengaluru tech teams, onboarding kits, and thoughtful client appreciation. Clean monochrome-earth aesthetics with subtle branding space on the sleeve and card—never loud or promotional.',
      included: [
        'Matte sage linen hardcover A5 notebook',
        'Weighted brass-accented rollerball pen',
        'Chikmagalur single-estate roast coffee tin (100g)',
        'Hand-glazed speckled stoneware coffee mug',
        'Custom company welcome or appreciation card'
      ],
      packaging: 'Kraft-ivory rigid presentation box with custom corporate belly band.',
      bulkMinQty: 15,
      bulkNote: 'Volume pricing & subtle debossed notebook branding available from 25+ kits.',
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
      categories: ['corporate-gifting', 'festival-gifts', 'personalised-hampers'],
      price: 1799,
      bestseller: false,
      featuredWedding: false,
      personalisable: true,
      badge: 'Executive Suite',
      shortDesc: 'Our flagship ₹1,799 corporate celebration hamper with brass keepsake, silk potlis, and gourmet dry fruits.',
      description: 'Elevated gifting for leadership, annual milestones, and key festive client dispatches. Combines handcrafted brass keepsakes, raw-silk potlis of dry fruits, and bespoke co-branded stationery.',
      included: [
        'Engraved brass keepsake box & pair of brass diyas',
        'Twin ivory & terracotta silk potlis with roasted almonds & pistachios',
        'Artisanal honey & spice jar pairing',
        'Custom co-branded CEO / team greeting card'
      ],
      packaging: 'Rigid presentation box with satin ribbon and individual outer mailer option.',
      bulkMinQty: 10,
      bulkNote: 'Supports single-location Bengaluru office delivery or multi-city employee home dispatches.',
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
      href: 'personalised-hampers.html',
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

  // Sample Demo Testimonials — Explicitly marked as placeholder/demo content
  const TESTIMONIALS = [
    {
      tag: 'Sample Demo Content · Wedding Return Gifts',
      quote: '“Our 280 wedding return gift potlis arrived in Indiranagar two days before the Muhurtham, each tied with our custom monogram tag. Guests genuinely kept and reused them.”',
      author: 'Ananya & Karthik R. · Bengaluru (Demo Placeholder)'
    },
    {
      tag: 'Sample Demo Content · Corporate Diwali',
      quote: '“We needed 120 Diwali hampers under ₹700 that felt warm and tasteful rather than generic corporate plastic. The sage packaging and roasted nut jars stood out immediately.”',
      author: 'Meera Nair · People Operations, Bengaluru (Demo Placeholder)'
    },
    {
      tag: 'Sample Demo Content · Engagement & Haldi',
      quote: '“Ordering both 60 Haldi favours and 15 VIP family hampers in one place saved weeks of coordinating vendors. The WhatsApp team helped balance our budget effortlessly.”',
      author: 'Rohan & Diya S. · Mysuru (Demo Placeholder)'
    },
    {
      tag: 'Sample Demo Content · Personalised Gifting',
      quote: '“Sent the Anniversary Hamper with a handwritten-style note to my parents in Jayanagar. The brass urli candle and linen wrapping felt genuinely boutique.”',
      author: 'Priya Kulkarni · Bengaluru (Demo Placeholder)'
    }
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
      const subMatch = !subcategory || item.category.toLowerCase().includes(subcategory.toLowerCase());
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
    PRODUCTS,
    OCCASIONS,
    PRICE_BRACKETS,
    TESTIMONIALS,
    formatINR,
    getProductBySlug,
    filterProducts
  };
})();
