import LocationPage from '../components/LocationPage'
import { reviews, pricingFaq, certifiedFaq, locationServices } from './locations/shared'

const data = {
  path: '/accounting-services-california',
  label: 'California',
  crumb: 'California',
  title: 'Accounting, Bookkeeping & Tax Services in California',
  sub: 'Certified bookkeeping, accounting, QuickBooks & Xero and tax preparation for California small businesses and individuals, handled 100% online.',
  badges: ['Serving all of California', 'QuickBooks & Xero certified', 'BBB accredited', '12+ years in business'],

  introLabel: 'Accounting for California Businesses',
  introTitle: 'Clear Books for One of the Most Complex Tax States',
  intro: [
    'California has a progressive state income tax, an annual tax on LLCs and corporations, and sales tax rates that change from one district to the next. Keeping your records accurate is the best way to stay compliant and avoid paying more than you owe.',
    'From our base in Charlotte, NC, we have served clients nationwide for more than 12 years. California clients work with us entirely online: you upload documents to our secure portal, and you work directly with a certified professional by phone or email.',
  ],

  servicesLabel: 'Our Services in California',
  services: locationServices({
    place: 'California',
    taxDesc: 'Federal and California returns for individuals, families and businesses, filed accurately and on time.',
    taxPoints: [
      'Individual and family returns',
      'LLC, S corporation and other entity returns',
      'Tracking of the $800 annual tax',
      'Year-round tax planning',
    ],
    salesTaxDesc: 'California sales and use tax handled from registration to filing, with the correct district rates applied.',
    salesTaxPoints: [
      'Registration with the CDTFA',
      'District tax rates set up in your books',
      'Return preparation and filing',
      'Help with notices and discrepancies',
    ],
  }),

  factsLabel: 'California Tax Know-How',
  factsTitle: 'What California Taxpayers Should Know',
  facts: [
    {
      figure: '1%\u201312.3%',
      title: 'State income tax rates',
      text: 'California has nine income tax brackets from 1% to 12.3%, plus an extra 1% on taxable income over $1 million.',
      source: 'https://www.nerdwallet.com/taxes/learn/california-state-tax',
      sourceLabel: 'NerdWallet',
    },
    {
      figure: '$800',
      title: 'Annual tax for LLCs',
      text: 'Every LLC doing business or organized in California must pay an $800 annual tax, and corporations pay at least an $800 minimum franchise tax, even in a loss year.',
      source: 'https://www.ftb.ca.gov/file/business/types/limited-liability-company',
      sourceLabel: 'California Franchise Tax Board',
    },
    {
      figure: '7.25%',
      title: 'Base sales tax, plus district taxes',
      text: 'The statewide base sales and use tax rate is 7.25%. Many cities and counties add district taxes on top, so the rate depends on where you sell.',
      source: 'https://cdtfa.ca.gov/taxes-and-fees/know-your-rate.htm',
      sourceLabel: 'CDTFA',
    },
  ],

  audienceTitle: 'Serving California Businesses and Individuals',
  audience: [
    { title: 'Small businesses and LLCs', desc: 'that want clean books and their annual tax handled on time.' },
    { title: 'E-commerce and Amazon sellers', desc: 'who need sales, fees and district taxes recorded correctly.' },
    { title: 'Self-employed and creators', desc: 'who want every deduction on their federal and California returns.' },
    { title: 'Individuals and families', desc: 'who want their federal and California returns done right.' },
  ],
  reviews,

  areasTitle: 'Clients Across California',
  areasSub: 'Because everything is handled online, we work with clients anywhere in California, including:',
  areas: [
    'Los Angeles', 'San Diego', 'San Francisco', 'San Jose', 'Sacramento', 'Oakland',
    'Fresno', 'Long Beach', 'Irvine', 'Santa Ana', 'Riverside', 'Bakersfield',
  ],

  faqTitle: 'California Clients Ask',
  faqs: [
    {
      q: 'Do you provide accounting services in California?',
      a: 'Yes. Taxoff provides bookkeeping, accounting, QuickBooks and Xero, tax preparation and sales tax services to individuals and businesses throughout California, fully online from our base in Charlotte, NC.',
    },
    {
      q: 'Does my California LLC have to pay the $800 annual tax?',
      a: 'Generally yes. Every LLC doing business or organized in California owes the $800 annual tax, and an additional LLC fee applies at higher income levels. We track both and make sure they are paid on time.',
    },
    {
      q: 'Can you handle California sales tax?',
      a: 'Yes. We register your business with the California Department of Tax and Fee Administration (CDTFA), set up the correct district rates in QuickBooks or Xero, and prepare and file your sales and use tax returns.',
    },
    pricingFaq,
    certifiedFaq,
    {
      q: 'Do I need to meet in person?',
      a: 'No. Our process is 100% remote: you share documents through our secure cloud portal and we talk by phone or email.',
    },
  ],

  ctaTitle: 'Looking for an accountant in California?',
}

function CaliforniaPage() {
  return <LocationPage data={data} />
}

export default CaliforniaPage
