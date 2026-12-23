// One place for every page's SEO tags.
// Used by the <Seo> component in the browser AND by scripts/prerender-meta.js at build time,
// which writes these tags into each page's HTML so search engines see them without running JavaScript.
// Keep titles under 60 characters and descriptions under 160.

export const SITE_URL = 'https://mytaxoff.com'

export const pageSeo = {
  '/': {
    title: 'Small Business Accounting Services | Taxoff',
    description:
      'Small business accounting services, bookkeeping and tax services from a virtual accountant for small businesses. Charlotte NC and nationwide.',
  },
  '/services/bookkeeping-accounting': {
    title: 'Virtual Bookkeeping Services for Small Business | Taxoff',
    description:
      'Monthly virtual bookkeeping services for small business, startups, ecommerce and self-employed owners. QuickBooks & Xero certified. From $200/mo.',
  },
  '/services/quickbooks-xero-proadvisor': {
    title: 'QuickBooks ProAdvisor & Xero Advisor Services | Taxoff',
    description:
      'Certified QuickBooks ProAdvisor and Xero advisor: QuickBooks Online and Xero setup, Desktop to Online migration, cleanup and training. Charlotte NC & online.',
  },
  '/services/tax-preparation': {
    title: 'Tax Preparation Services in Charlotte NC | Taxoff',
    description:
      'Tax preparation services in Charlotte NC and online. Work with a tax accountant for small business on personal and business returns. From $200.',
  },
  '/accounting-services-charlotte-nc': {
    title: 'Accounting & Bookkeeping Services in Charlotte, NC | Taxoff',
    description:
      'Accounting, bookkeeping, QuickBooks & Xero and tax preparation services in Charlotte, NC. Certified pros, 100% online. Book a free consultation.',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'AccountingService',
      name: 'Taxoff',
      url: 'https://mytaxoff.com/accounting-services-charlotte-nc',
      telephone: '+1-704-280-6683',
      email: 'tax-off@outlook.com',
      areaServed: [
        { '@type': 'City', name: 'Charlotte', containedInPlace: { '@type': 'State', name: 'North Carolina' } },
        { '@type': 'AdministrativeArea', name: 'Mecklenburg County, NC' },
      ],
      openingHoursSpecification: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '07:00',
        closes: '17:00',
      },
      sameAs: [
        'https://www.bbb.org/us/nc/charlotte/profile/accounting/taxoff-llc-0473-92034603',
        'https://www.thumbtack.com/nc/charlotte/accounting/taxoff/service/382472038009315338',
      ],
    },
  },
  '/accounting-services-florida': {
    title: 'Accounting & Bookkeeping Services in Florida | Taxoff',
    description:
      'Online accounting, bookkeeping, QuickBooks & Xero and tax services for Florida small businesses and individuals. Certified pros. Free consultation.',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'AccountingService',
      name: 'Taxoff',
      url: 'https://mytaxoff.com/accounting-services-florida',
      telephone: '+1-704-280-6683',
      email: 'tax-off@outlook.com',
      areaServed: { '@type': 'State', name: 'Florida' },
      sameAs: [
        'https://www.bbb.org/us/nc/charlotte/profile/accounting/taxoff-llc-0473-92034603',
        'https://www.thumbtack.com/nc/charlotte/accounting/taxoff/service/382472038009315338',
      ],
    },
  },
  '/accounting-services-california': {
    title: 'Accounting & Bookkeeping Services in California | Taxoff',
    description:
      'Online accounting, bookkeeping, QuickBooks & Xero and tax services for California small businesses, LLCs and individuals. Certified pros.',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'AccountingService',
      name: 'Taxoff',
      url: 'https://mytaxoff.com/accounting-services-california',
      telephone: '+1-704-280-6683',
      email: 'tax-off@outlook.com',
      areaServed: { '@type': 'State', name: 'California' },
      sameAs: [
        'https://www.bbb.org/us/nc/charlotte/profile/accounting/taxoff-llc-0473-92034603',
        'https://www.thumbtack.com/nc/charlotte/accounting/taxoff/service/382472038009315338',
      ],
    },
  },
  '/about': {
    title: 'About Taxoff | QuickBooks Certified Bookkeeper, Charlotte NC',
    description:
      'Meet Taxoff, a QuickBooks certified bookkeeper and consultant in Charlotte NC helping small businesses with bookkeeping and tax for 12+ years.',
  },
  '/contact': {
    title: 'Contact a Business Accountant | Taxoff Charlotte NC',
    description:
      'Need a business accountant near me? Taxoff serves Charlotte NC and clients nationwide. Call (704) 280-6683 or book a free consultation.',
  },
}
