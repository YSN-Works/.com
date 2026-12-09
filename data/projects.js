/**
 * YSN Works — Portfolio Projects Data
 * ============================================================
 * To add, edit, or remove projects, modify the `YSN_PROJECTS` array below.
 * The Portfolio 3D Coverflow carousel and Case Study modal render
 * automatically from this file without modifying index.html.
 *
 * Fields:
 * - id:           Unique string slug
 * - title:        Project / brand display name
 * - category:     Project category label
 * - description:  Short verified summary shown on card & modal
 * - details:      Extended verified overview shown inside the Case Study modal
 * - image:        Relative path to screenshot in assets/images/projects/
 * - websiteUrl:   Live destination URL
 * - technologies: Array of verified technologies used
 * - featured:     Boolean flag
 */

window.YSN_PROJECTS = [
  {
    id: 'hamza-dental-centre',
    title: 'Dr. Hamza Dental Centre',
    category: 'Healthcare & Medical Web',
    description:
      'Editorial clinical website for a microscopic restorative and cosmetic dental practice in Lahore, featuring doctor profile, treatment pages, and appointment booking flows.',
    details:
      'Designed around a refined clinical aesthetic with clear service hierarchy, doctor credentials, treatment showcases, and direct clinic booking CTAs tailored for desktop and mobile visitors.',
    image: 'assets/images/projects/hamzadental.webp',
    websiteUrl: 'https://hamzadentalcentre.com/',
    technologies: ['WordPress', 'Elementor', 'HTML', 'CSS', 'JavaScript'],
    featured: true
  },
  {
    id: 'my-small-recipes',
    title: 'MySmallRecipes',
    category: 'Editorial Blog & Publishing',
    description:
      'Clean, reader-focused culinary and recipe publishing platform organized into intuitive meal categories with structured recipe layouts and photography showcases.',
    details:
      'Built with an uncluttered content-first architecture featuring category navigation across Pasta, Bread, Beverage, Salad, Soup, Sweet, and Vegan collections for effortless recipe discovery.',
    image: 'assets/images/projects/mysmallrecipes.webp',
    websiteUrl: 'https://mysmallrecipes.com/',
    technologies: ['WordPress', 'HTML', 'CSS', 'JavaScript'],
    featured: true
  },
  {
    id: 'furniture-hub',
    title: 'FurnitureHub Pakistan',
    category: 'E-Commerce Marketplace',
    description:
      'Multi-category online furniture and interior retail platform offering beds, sofas, dining collections, promotional showcases, and interior consultancy navigation.',
    details:
      'Structured as a scalable WooCommerce storefront supporting categorized browsing, featured product sliders, interior consultancy callouts, and responsive product discovery across devices.',
    image: 'assets/images/projects/furniturehub.webp',
    websiteUrl: 'https://furniturehub.pk/',
    technologies: ['WordPress', 'WooCommerce', 'HTML', 'CSS', 'JavaScript'],
    featured: true
  },
  {
    id: 'scent-you',
    title: 'ScentYou Pakistan',
    category: 'Luxury Fragrance E-Commerce',
    description:
      'Direct-to-consumer fragrance storefront for a Pakistani perfume and attar house, featuring dark editorial campaign banners, discount collections, and loyalty flows.',
    details:
      'Crafted as a high-contrast e-commerce storefront showcasing signature perfumes, new arrivals, promotional campaigns, and loyalty programme navigation across desktop and mobile.',
    image: 'assets/images/projects/scentyou.webp',
    websiteUrl: 'https://scentyou.pk/',
    technologies: ['Shopify', 'HTML', 'CSS', 'JavaScript'],
    featured: true
  }
];
