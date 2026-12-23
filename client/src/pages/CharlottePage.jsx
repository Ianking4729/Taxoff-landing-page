import LocationPage from '../components/LocationPage'
import { reviews, pricingFaq, certifiedFaq, locationServices } from './locations/shared'

const NCDOR = 'NC Department of Revenue'

const data = {
  path: '/accounting-services-charlotte-nc',
  label: 'Charlotte, NC',
  crumb: 'Charlotte, NC',
  title: 'Accounting, Bookkeeping & Tax Services in Charlotte, NC',
  sub: 'Certified bookkeeping, accounting, QuickBooks & Xero and tax preparation for Charlotte small businesses and families, handled securely online by a local team.',
  badges: ['Based in Charlotte, NC', 'QuickBooks & Xero certified', 'BBB accredited', '12+ years in business'],

  introLabel: 'Your Charlotte Accountant',
  introTitle: 'Local Expertise, Without the Office Visits',
  intro: [
    'Running a business in Charlotte means keeping up with federal rules, North Carolina returns and Mecklenburg County sales tax, all while serving your customers. Taxoff takes the books and the tax filings off your plate.',
    'For more than 12 years we have helped over 200 clients keep accurate records and pay less in tax. You work directly with a certified professional who knows North Carolina tax, and everything is handled online, so it fits around your schedule.',
  ],

  servicesLabel: 'Our Services in Charlotte',
  services: locationServices({
    place: 'Charlotte',
    taxDesc: 'Federal and North Carolina returns for individuals, families and businesses, filed accurately and on time.',
    taxPoints: [
      'Individual and family returns',
      'Small business and entity returns',
      'Year-round tax planning',
      'Help when you are behind on filing',
    ],
    salesTaxDesc: 'North Carolina sales and use tax handled from registration to filing, including the new Mecklenburg County rate.',
    salesTaxPoints: [
      'Registration with the NC Department of Revenue',
      'Sales tax tracking in your books',
      'Return preparation and filing',
      'Help with notices and discrepancies',
    ],
  }),

  factsLabel: 'North Carolina Tax Know-How',
  factsTitle: 'What Charlotte Taxpayers Should Know',
  facts: [
    {
      figure: '8.25%',
      title: 'Mecklenburg County sales tax',
      text: 'The combined rate rose from 7.25% to 8.25% on July 1, 2026. Charlotte sellers need the new rate in their systems and on their returns.',
      source: 'https://www.ncdor.gov/news/press-releases/2026/06/24/mecklenburg-county-impose-additional-one-percent-sales-tax-beginning-july-1',
      sourceLabel: NCDOR,
    },
    {
      figure: '3.99%',
      title: 'NC individual income tax rate for 2026',
      text: 'North Carolina has a flat income tax rate. It is 3.99% for tax year 2026 and is set to fall to 3.49% from 2027.',
      source: 'https://www.ncdor.gov/taxes-forms/individual-income-tax/tax-rate-schedules',
      sourceLabel: NCDOR,
    },
    {
      figure: 'Apr 15',
      title: 'NC and federal returns, one deadline',
      text: 'Calendar-year North Carolina individual returns are due April 15, like federal returns, and the NC return starts from your federal income. We prepare both together so the numbers match.',
      source: 'https://www.ncdor.gov/taxes-forms/individual-income-tax/extensions',
      sourceLabel: NCDOR,
    },
  ],

  audienceTitle: 'Serving Charlotte Businesses and Families',
  audience: [
    { title: 'Small business owners', desc: 'in Charlotte who want clean books without hiring in-house.' },
    { title: 'E-commerce and Amazon sellers', desc: 'who need sales, fees and NC sales tax recorded correctly.' },
    { title: 'Self-employed and freelancers', desc: 'who want every deduction at tax time.' },
    { title: 'Individuals and families', desc: 'who want their federal and NC returns done right.' },
  ],
  reviews,

  areasTitle: 'Charlotte and the Surrounding Region',
  areasSub: 'Because everything is handled online, we work with clients across the Charlotte region and throughout the United States.',
  areas: [
    'Charlotte', 'Matthews', 'Mint Hill', 'Pineville', 'Huntersville', 'Cornelius',
    'Davidson', 'Concord', 'Gastonia', 'Mooresville', 'Fort Mill, SC', 'Rock Hill, SC',
  ],

  faqTitle: 'Charlotte Clients Ask',
  faqs: [
    {
      q: 'Do you provide accounting services in Charlotte, NC?',
      a: 'Yes. Taxoff is based in Charlotte and provides bookkeeping, accounting, QuickBooks and Xero, tax preparation and sales tax services to individuals and businesses across Charlotte and Mecklenburg County, as well as clients nationwide.',
    },
    {
      q: 'Do I need to come to an office?',
      a: 'No. Our process is 100% remote: you share documents through our secure cloud portal and we talk by phone or email, so you never need to drive across town.',
    },
    {
      q: 'Can you help with the new Mecklenburg County sales tax rate?',
      a: 'Yes. We can update your sales tax settings in QuickBooks or Xero, check your recent returns use the correct 8.25% rate, and file your North Carolina sales and use tax returns for you.',
    },
    pricingFaq,
    certifiedFaq,
    {
      q: 'Do you only work with clients in Charlotte?',
      a: 'No. We serve the wider Charlotte region, including surrounding towns in North and South Carolina, and clients across the United States.',
    },
  ],

  ctaTitle: 'Looking for an accountant in Charlotte?',
}

function CharlottePage() {
  return <LocationPage data={data} />
}

export default CharlottePage
