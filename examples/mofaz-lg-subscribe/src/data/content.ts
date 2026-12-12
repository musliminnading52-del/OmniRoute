// Editable copy. Anything marked confirm: true is shown with a "To confirm with MOFAZZ" tag
// because the exact terms must come from LG or MOFAZZ, not from this website.

export const BENEFITS = [
  { icon: 'coins', title: 'Affordable monthly subscription', text: 'Pay a monthly fee for selected LG appliances instead of the full price upfront.', source: 'lg' },
  { icon: 'sparkles', title: 'Premium LG home appliances', text: 'Refrigerators, washers, TVs, purifiers and more from the LG Subscribe range.', source: 'lg' },
  { icon: 'wrench', title: 'Installation support', text: 'Installation arrangements differ by product. MOFAZZ confirms them with you before delivery.', source: 'mofaz' },
  { icon: 'shield', title: 'Product care and service', text: 'Each product lists its care or warranty period, for example 5 or 7 years. Check the product page.', source: 'lg' },
  { icon: 'sliders', title: 'Flexible subscription options', text: 'Plans and promotions vary by product. Ask which option suits your home.', source: 'lg' },
  { icon: 'message', title: 'Easy WhatsApp enquiry', text: 'Send your chosen product in one tap. MOFAZZ replies and helps with the application.', source: 'mofaz' },
] as const

export const STEPS = [
  { icon: 'search', title: 'Choose your product', text: 'Browse and select your preferred LG appliance.' },
  { icon: 'message', title: 'WhatsApp MOFAZZ', text: 'Send your selected product and subscription enquiry.' },
  { icon: 'check', title: 'Eligibility and application', text: 'MOFAZZ assists you with the application and eligibility checking.' },
  { icon: 'truck', title: 'Delivery and installation', text: 'Proceed with the approved subscription and installation arrangements.' },
] as const

// Promotions point at a product id in products.ts; the price comes from that product.
// None of these are guaranteed to be active: "period" is shown to customers as-is.
export const PROMOTIONS = [
  {
    productId: '50nu865bpsa',
    title: 'RM10 off monthly on LG NANO TVs',
    period: 'End date not published. Confirm with MOFAZZ.',
    terms: 'Per the LG Malaysia listing: RM10 off monthly with 2 new LG subscriptions. Promo price applies to the first 9 months only.',
  },
  {
    productId: 'gc-b257kljr',
    title: 'RM10 off monthly on the 664L fridge',
    period: 'End date not published. Confirm with MOFAZZ.',
    terms: 'Per the LG Malaysia listing: RM10 off monthly with 2 new LG subscriptions. Promo price applies to the first 12 months only.',
  },
  {
    productId: 'fx1411r5wr',
    title: 'RM10 off monthly on front load washers',
    period: 'End date not published. Confirm with MOFAZZ.',
    terms: 'Per the LG Malaysia listing: RM10 off monthly with 2 new LG subscriptions. Promo price applies to the first 12 months only.',
  },
]

export const FAQ = [
  { q: 'What is LG Subscribe?', a: 'LG Subscribe is LG Malaysia’s programme for paying a monthly fee for selected LG appliances instead of buying them outright. MOFAZZ is a sales and customer assistance channel that helps you enquire and apply.' },
  { q: 'How does monthly subscription work?', a: 'Each product shows a monthly price. Some products have a promo price for the first few months, then the regular monthly price applies. The exact amounts are shown on every product card.' },
  { q: 'How many years is the subscription?', a: 'Products list a care or warranty period such as 5 or 7 years. The exact contract term for each product must be confirmed before you apply.', confirm: true },
  { q: 'Is installation included?', a: 'Installation terms depend on the product and plan. MOFAZZ will confirm what is included before you proceed.', confirm: true },
  { q: 'What are the service and warranty benefits?', a: 'The care or warranty period is shown per product, for example 5 years warranty on the LG NANO TVs or 7 years care on the fridge and washers. The full coverage terms are set by LG.', confirm: true },
  { q: 'How do I apply?', a: 'Tap Order now on a product, fill in the short form and continue to WhatsApp. MOFAZZ replies and guides you through the application.' },
  { q: 'How do I check my eligibility?', a: 'Eligibility is checked as part of the application. Send your enquiry on WhatsApp and MOFAZZ will explain what is needed.', confirm: true },
  { q: 'Can I subscribe to more than one product?', a: 'Yes, you can enquire about several products. Some promotions, such as RM10 off monthly, apply when you take 2 new LG subscriptions. Ask MOFAZZ for the current conditions.' },
]

export const PRIVACY = [
  'This website does not store your details. When you fill in the order form, your name, phone number and area are only used to write a WhatsApp message on your own device.',
  'Nothing is sent until you press send in WhatsApp. Once sent, WhatsApp’s own privacy policy applies, and MOFAZZ will use your details only to reply to your enquiry.',
  'MOFAZZ does not sell your information. To ask for your details to be deleted, message us on WhatsApp.',
]

export const TERMS = [
  'MOFAZZ LG Subscribe Kipmall Bangi is a sales and customer assistance channel. It is not the official LG corporate website.',
  'Product names, model numbers and prices are taken from the LG Malaysia LG Subscribe listing on the date shown on the site and can change. Always confirm before you apply.',
  'The order form creates a WhatsApp enquiry. It is not a payment, a confirmed order or an approved subscription. Approval depends on eligibility checks and LG’s terms.',
  'Promotions may end or change without notice. Installation, care and warranty terms are set by LG and the product plan.',
]
