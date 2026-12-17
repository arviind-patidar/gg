/**
 * Gifting Gesture — Global Site Configuration
 * --------------------------------------------------------------------------
 * Centralize business identity, WhatsApp / contact details, Rajasthan &
 * pan-India delivery settings, and payment integration readiness flags.
 */
window.GIFTING_CONFIG = {
  brandName: 'Gifting Gesture',
  tagline: 'A Thoughtful Way to Celebrate.',
  siteBaseUrl: 'https://arviind-patidar.github.io/gg',
  currencySymbol: '₹',
  currencyCode: 'INR',

  // Business Contact & WhatsApp Configuration
  whatsappNumber: '919057548892',
  whatsappDisplay: '9057548892',
  supportEmail: 'hello@giftinggesture.in',
  businessLocation: 'Nimbahera, Rajasthan, India',
  serviceAreaSummary: 'Nimbahera, Chittorgarh & nearby markets, with pan-India delivery where operationally supported.',
  workingHours: 'Monday – Saturday, 10:00 AM – 7:00 PM IST',

  // Payment Gateway Integration Readiness (Not yet configured)
  paymentGateway: {
    provider: 'Razorpay',
    configured: false,
    orderEndpointPlaceholder: '/api/create-razorpay-order'
  },

  // Bulk Enquiry Backend / CRM Readiness (Not yet configured)
  bulkEnquiryEndpointPlaceholder: '/api/bulk-enquiry',

  // Delivery & Pricing Configuration
  serviceableRegions: {
    localNimbaheraPrefix: '3126',
    chittorgarhPrefix: '312',
    rajasthanPrefixes: ['30', '31', '32', '33', '34'],
    freeShippingThreshold: 1499,
    standardShippingFee: 99,
    taxNote: 'Applicable taxes included in listed price (GST breakup provided on bulk/business invoices).'
  }
};
