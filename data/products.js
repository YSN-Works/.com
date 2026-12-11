/**
 * YSN Works — Digital Products Data
 * ============================================================
 * Data-driven product catalog for the 3D Interactive Bookshelf.
 * Add more products to `YSN_PRODUCTS` in the future; the bookshelf
 * renders each entry as a physical 3D volume automatically.
 */

window.YSN_PRODUCT_CATEGORIES = [
  'E-books & Guides'
];

window.YSN_PRODUCTS = [
  {
    id: 'html-css-notes',
    title: 'HTML & CSS Notes',
    spineTitle: 'HTML & CSS NOTES',
    category: 'E-books & Guides',
    author: 'YSN Works',
    language: 'English',
    price: '$0.99 USD',
    description:
      'Premium educational notes covering HTML and CSS, designed to help learners understand web development concepts through structured explanations and practical examples.',
    coverImage: 'assets/images/products/html-css-cover.webp',
    previewImage: 'assets/images/products/html-css-showcase.webp',
    featured: true,
    buyUrl: '' // Uses integrated WhatsApp checkout when empty; set a Stripe/LemonSqueezy/Gumroad URL here later if desired
  }
];
