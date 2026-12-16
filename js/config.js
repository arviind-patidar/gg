/**
 * Gifting Gesture — Global Site Configuration
 * --------------------------------------------------------------------------
 * Centralize business contact details, configurable WhatsApp number,
 * serviceable Karnataka pin-code ranges, and payment gateway readiness flags.
 * Update placeholder values before going live on Hostinger.
 */
window.GIFTING_CONFIG = {
  brandName: 'Gifting Gesture',
  tagline: 'A Thoughtful Way to Celebrate.',
  domainPlaceholder: 'https://www.giftinggesture.in', // Replace with live domain before deployment
  currencySymbol: '₹',
  currencyCode: 'INR',

  // Configurable WhatsApp concierge number (E.164 digits without '+' or spaces)
  // Replace '919000000000' with your verified business WhatsApp number.
  whatsappNumber: '919000000000',
  whatsappDisplay: '+91 90000 00000 (Placeholder)',
  supportEmail: 'concierge@giftinggesture.in',
  studioAddress: '14, Indiranagar 100 Feet Road, Bengaluru, Karnataka 560038 (Studio Appointment Placeholder)',
  workingHours: 'Monday – Saturday, 10:00 AM – 7:00 PM IST',
  instagramHandle: '@giftinggesture.in',
  instagramUrl: 'https://instagram.com/', // Replace with official brand profile URL

  // Payment Gateway Integration Readiness
  paymentGateway: {
    provider: 'Razorpay',
    configured: false, // Set true once backend order-creation endpoint & key_id are connected
    orderEndpointPlaceholder: '/api/create-razorpay-order',
    publicKeyPlaceholder: 'rzp_live_PLACEHOLDER_KEY'
  },

  // Bulk Enquiry CRM / Webhook Integration Readiness
  bulkEnquiryEndpointPlaceholder: '/api/bulk-enquiry',

  // Bengaluru & Karnataka Delivery Intelligence (560xxx = Bengaluru, 56-59xxxx = Karnataka)
  serviceableRegions: {
    bengaluruPrefix: '560',
    karnatakaPrefixes: ['56', '57', '58', '59'],
    freeShippingThreshold: 1499,
    standardShippingFee: 99
  }
};
