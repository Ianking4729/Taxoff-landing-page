import LocationPage from '../components/LocationPage'
import { reviews, pricingFaq, certifiedFaq, locationServices } from './locations/shared'

const FDOR = 'Florida Department of Revenue'

const data = {
  path: '/accounting-services-florida',
  label: 'Florida',
  crumb: 'Florida',
  title: 'Accounting, Bookkeeping & Tax Services in Florida',
  sub: 'Certified bookkeeping, accounting, QuickBooks & Xero and tax preparation for Florida small businesses and individuals, handled 100% online.',
  badges: ['Serving all of Florida', 'QuickBooks & Xero certified', 'BBB accredited', '12+ years in business'],

  introLabel: 'Accounting for Florida Businesses',
  introTitle: 'Expert Help Across the Sunshine State, Fully Online',
  intro: [
    'Florida has no personal income tax, but that does not mean there is nothing to file. Businesses still deal with federal returns, Florida sales tax and county surtaxes, and corporate income tax for C corporations. Taxoff keeps your books and filings in order so you can focus on growth.',
    'From our base in Charlotte, NC, we have served clients nationwide for more than 12 years. Florida clients work with us entirely online: you upload documents to our secure portal, and you work directly with a certified professional by phone or email.',
  ],

  servicesLabel: 'Our Services in Florida',
  services: locationServices({
    place: 'Florida',
    taxDesc: 'Federal returns for Florida individuals and families, and federal and Florida corporate returns for businesses.',
    taxPoints: [
      'Individual and family federal returns',
      'Small business and entity returns',
      'Florida corporate income tax returns for C corporations',
      'Year-round tax planning',
    ],
    salesTaxDesc: 'Florida sales and use tax handled from registration to filing, including the right county surtax for every sale.',
    salesTaxPoints: [
      'Registration with the Florida Department of Revenue',
      'County surtax rates set up in your books',
      'Return preparation and filing',
      'Help with notices and discrepancies',
    ],
  }),

  factsLabel: 'Florida Tax Know-How',
  factsTitle: 'What Florida Taxpayers Should Know',
  facts: [
    {
      figure: '0%',
      title: 'No personal income tax',
      text: 'Florida does not tax individual income, so most residents file only a federal return. Moving here mid-year can still mean a part-year return in your former state.',
      source: 'https://taxfoundation.org/statetaxindex/states/florida/',
      sourceLabel: 'Tax Foundation',
    },
    {
      figure: '6%',
      title: 'State sales tax, plus county surtax',
      text: 'Florida\u2019s general sales tax rate is 6%, and most counties add a discretionary sales surtax. The rate you charge depends on the county where the sale is delivered.',
      source: 'https://floridarevenue.com/taxes/taxesfees/Pages/sales_tax.aspx',
      sourceLabel: FDOR,
    },
    {
      figure: '5.5%',
      title: 'Corporate income tax',
      text: 'Florida taxes corporate income at 5.5% for tax years beginning on or after January 1, 2022. It generally applies to C corporations, not to S corporations or sole proprietors.',
      source: 'https://floridarevenue.com/taxes/taxesfees/Pages/corporate.aspx',
      sourceLabel: FDOR,
    },
  ],

  audienceTitle: 'Serving Florida Businesses and Individuals',
  audience: [
    { title: 'Small business owners', desc: 'across Florida who want clean books without hiring in-house.' },
    { title: 'E-commerce and Amazon sellers', desc: 'who need sales, fees and county surtaxes recorded correctly.' },
    { title: 'Self-employed and remote workers', desc: 'who want every deduction on their federal return.' },
    { title: 'New Florida residents', desc: 'who moved here and still need to settle their former state\u2019s return.' },
  ],
  reviews,

  areasTitle: 'Clients Across Florida',
  areasSub: 'Because everything is handled online, we work with clients anywhere in Florida, including:',
  areas: [
    'Miami', 'Orlando', 'Tampa', 'Jacksonville', 'Fort Lauderdale', 'St. Petersburg',
    'West Palm Beach', 'Tallahassee', 'Naples', 'Sarasota', 'Fort Myers', 'Gainesville',
  ],

  faqTitle: 'Florida Clients Ask',
  faqs: [
    {
      q: 'Do you provide accounting services in Florida?',
      a: 'Yes. Taxoff provides bookkeeping, accounting, QuickBooks and Xero, tax preparation and sales tax services to individuals and businesses throughout Florida, fully online from our base in Charlotte, NC.',
    },
    {
      q: 'Do I need to file a Florida income tax return?',
      a: 'Individuals do not, because Florida has no personal income tax, but you still file a federal return. C corporations doing business in Florida may need to file a Florida corporate income tax return. We confirm exactly what applies to you.',
    },
    {
      q: 'Can you handle Florida sales tax and county surtaxes?',
      a: 'Yes. We register your business with the Florida Department of Revenue, set up the correct county surtax rates in QuickBooks or Xero, and prepare and file your sales and use tax returns.',
    },
    pricingFaq,
    certifiedFaq,
    {
      q: 'Do I need to meet in person?',
      a: 'No. Our process is 100% remote: you share documents through our secure cloud portal and we talk by phone or email.',
    },
  ],

  ctaTitle: 'Looking for an accountant in Florida?',
}

function FloridaPage() {
  return <LocationPage data={data} />
}

export default FloridaPage
