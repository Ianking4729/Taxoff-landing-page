import { BadgeCheck, BookOpen, FileText, Receipt } from 'lucide-react'

// Content shared by every location page.

export const reviews = [
  {
    text: 'Taxoff was EXCELLENT. I was way behind on getting my taxes filed and he was able to immediately get both my individual and business taxes filed in 2 days. The process was seamless.',
    author: 'Jonelle F.',
    date: 'October 2025 · Business Tax Preparation',
  },
  {
    text: 'George handles my Amazon business finances perfectly. He fixed my books, found deductions others missed, and set up my QuickBooks better than before. Highly recommend.',
    author: 'Bethenny T.',
    date: 'May 2025 · Bookkeeping',
  },
]

export const pricingFaq = {
  q: 'How much do your services cost?',
  a: 'Monthly bookkeeping starts at $200/mo, tax preparation starts at $200 and sales tax filing starts at $50. QuickBooks and Xero work is quoted after a free consultation.',
}

export const certifiedFaq = {
  q: 'Are you certified?',
  a: 'Yes. Taxoff is a QuickBooks Certified ProAdvisor, Xero Certified Advisor, Digits Certified (Level III) and a Sage Intacct partner, H&R Block certified, background verified and BBB accredited.',
}

// The four service cards. `place` is the city or state name; the tax and sales tax
// cards take location-specific wording.
export function locationServices({ place, taxDesc, taxPoints, salesTaxDesc, salesTaxPoints }) {
  return [
    {
      icon: <BookOpen size={22} />,
      title: 'Bookkeeping & Accounting',
      price: 'From $200/mo',
      desc: `Monthly bookkeeping and virtual accounting for ${place} small businesses, plus catch-up work when you have fallen behind.`,
      points: [
        'Bank and credit card reconciliations',
        'Accounts payable & receivable',
        'Monthly financial reports and cash flow',
        'Catch-up and cleanup of past months or years',
      ],
      link: '/services/bookkeeping-accounting',
    },
    {
      icon: <BadgeCheck size={22} />,
      title: 'QuickBooks & Xero ProAdvisor',
      desc: 'A QuickBooks Certified ProAdvisor and Xero Certified Advisor to set up, migrate and fix your accounting software.',
      points: [
        'QuickBooks Online and Xero setup',
        'QuickBooks Desktop to Online migration',
        'File cleanup and reconciliation',
        'Training for owners and staff',
      ],
      link: '/services/quickbooks-xero-proadvisor',
    },
    {
      icon: <FileText size={22} />,
      title: 'Tax Preparation',
      price: 'From $200',
      desc: taxDesc,
      points: taxPoints,
      link: '/services/tax-preparation',
    },
    {
      icon: <Receipt size={22} />,
      title: 'Sales Tax Setup & Filing',
      price: 'From $50',
      desc: salesTaxDesc,
      points: salesTaxPoints,
      link: '/services/tax-preparation#sales-tax',
    },
  ]
}
