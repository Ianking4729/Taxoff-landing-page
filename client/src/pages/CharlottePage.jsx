import { Link } from 'react-router-dom'
import {
  ArrowRight, BadgeCheck, BookOpen, Check, FileText, MapPin, Quote, Receipt, Star,
} from 'lucide-react'
import Seo from '../components/Seo'
import PageHeader from '../components/PageHeader'
import ProcessSteps from '../components/ProcessSteps'
import CtaBand from '../components/CtaBand'

const PATH = '/accounting-services-charlotte-nc'

const services = [
  {
    icon: <BookOpen size={22} />,
    title: 'Bookkeeping & Accounting',
    price: 'From $200/mo',
    desc: 'Monthly bookkeeping and virtual accounting for Charlotte small businesses, plus catch-up work when you have fallen behind.',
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
    desc: 'Federal and North Carolina returns for individuals, families and businesses, filed accurately and on time.',
    points: [
      'Individual and family returns',
      'Small business and entity returns',
      'Year-round tax planning',
      'Help when you are behind on filing',
    ],
    link: '/services/tax-preparation',
  },
  {
    icon: <Receipt size={22} />,
    title: 'Sales Tax Setup & Filing',
    price: 'From $50',
    desc: 'North Carolina sales and use tax handled from registration to filing, including the new Mecklenburg County rate.',
    points: [
      'Registration with the NC Department of Revenue',
      'Sales tax tracking in your books',
      'Return preparation and filing',
      'Help with notices and discrepancies',
    ],
    link: '/services/tax-preparation#sales-tax',
  },
]

const ncFacts = [
  {
    figure: '8.25%',
    title: 'Mecklenburg County sales tax',
    text: 'The combined rate rose from 7.25% to 8.25% on July 1, 2026. Charlotte sellers need the new rate in their systems and on their returns.',
    source: 'https://www.ncdor.gov/news/press-releases/2026/06/24/mecklenburg-county-impose-additional-one-percent-sales-tax-beginning-july-1',
  },
  {
    figure: '3.99%',
    title: 'NC individual income tax rate for 2026',
    text: 'North Carolina has a flat income tax rate. It is 3.99% for tax year 2026 and is set to fall to 3.49% from 2027.',
    source: 'https://www.ncdor.gov/taxes-forms/individual-income-tax/tax-rate-schedules',
  },
  {
    figure: 'Apr 15',
    title: 'NC and federal returns, one deadline',
    text: 'Calendar-year North Carolina individual returns are due April 15, like federal returns, and the NC return starts from your federal income. We prepare both together so the numbers match.',
    source: 'https://www.ncdor.gov/taxes-forms/individual-income-tax/extensions',
  },
]

const audience = [
  { title: 'Small business owners', desc: 'in Charlotte who want clean books without hiring in-house.' },
  { title: 'E-commerce and Amazon sellers', desc: 'who need sales, fees and NC sales tax recorded correctly.' },
  { title: 'Self-employed and freelancers', desc: 'who want every deduction at tax time.' },
  { title: 'Individuals and families', desc: 'who want their federal and NC returns done right.' },
]

const reviews = [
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

const areas = [
  'Charlotte', 'Matthews', 'Mint Hill', 'Pineville', 'Huntersville', 'Cornelius',
  'Davidson', 'Concord', 'Gastonia', 'Mooresville', 'Fort Mill, SC', 'Rock Hill, SC',
]

const faqs = [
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
  {
    q: 'How much do your services cost?',
    a: 'Monthly bookkeeping starts at $200/mo, tax preparation starts at $200 and sales tax filing starts at $50. QuickBooks and Xero work is quoted after a free consultation.',
  },
  {
    q: 'Are you certified?',
    a: 'Yes. Taxoff is a QuickBooks Certified ProAdvisor, Xero Certified Advisor, Digits Certified (Level III) and a Sage Intacct partner, H&R Block certified, background verified and BBB accredited.',
  },
  {
    q: 'Do you only work with clients in Charlotte?',
    a: 'No. We serve the wider Charlotte region, including surrounding towns in North and South Carolina, and clients across the United States.',
  },
]

function CharlottePage() {
  return (
    <>
      <Seo path={PATH} />

      <PageHeader
        label="Charlotte, NC"
        title="Accounting, Bookkeeping & Tax Services in Charlotte, NC"
        sub="Certified bookkeeping, accounting, QuickBooks & Xero and tax preparation for Charlotte small businesses and families, handled securely online by a local team."
        crumbs={[{ label: 'Charlotte, NC' }]}
      >
        <div className="page-header-meta">
          {['Based in Charlotte, NC', 'QuickBooks & Xero certified', 'BBB accredited', '12+ years in business'].map((b) => (
            <span className="meta-item" key={b}><Check size={15} /> {b}</span>
          ))}
        </div>
        <div className="page-header-actions">
          <Link to="/contact" className="btn-light">Book a Free Consultation</Link>
          <a href="tel:+17042806683" className="btn-outline-light">Call (704) 280-6683</a>
        </div>
      </PageHeader>

      <section className="page-section">
        <div className="page-container intro-split">
          <div>
            <div className="section-label">Your Charlotte Accountant</div>
            <h2 className="section-title">Local Expertise, Without the Office Visits</h2>
          </div>
          <div className="intro-text">
            <p>
              Running a business in Charlotte means keeping up with federal rules, North Carolina
              returns and Mecklenburg County sales tax, all while serving your customers. Taxoff
              takes the books and the tax filings off your plate.
            </p>
            <p>
              For more than 12 years we have helped over 200 clients keep accurate records and
              pay less in tax. You work directly with a certified professional who knows North
              Carolina tax, and everything is handled online, so it fits around your schedule.
            </p>
          </div>
        </div>
      </section>

      <section className="page-section alt">
        <div className="page-container">
          <div className="section-label">Our Services in Charlotte</div>
          <h2 className="section-title">Everything Your Finances Need, in One Place</h2>
          <div className="offering-grid">
            {services.map((s) => (
              <article className="offering-card" key={s.title}>
                <div className="offering-top">
                  <div className="offering-icon">{s.icon}</div>
                  {s.price && <span className="offering-price">{s.price}</span>}
                </div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                <ul className="check-list">
                  {s.points.map((pt) => <li key={pt}><Check size={16} /> {pt}</li>)}
                </ul>
                <Link to={s.link} className="service-link offering-link">
                  Learn more <ArrowRight size={14} />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="page-container">
          <div className="section-label">North Carolina Tax Know-How</div>
          <h2 className="section-title">What Charlotte Taxpayers Should Know</h2>
          <div className="fact-grid">
            {ncFacts.map((f) => (
              <article className="fact-card" key={f.title}>
                <span className="fact-figure">{f.figure}</span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
                {f.source && (
                  <a className="fact-source" href={f.source} target="_blank" rel="noreferrer">
                    Source: NC Department of Revenue
                  </a>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section alt">
        <div className="page-container two-col">
          <div>
            <div className="section-label">Who We Help</div>
            <h2 className="section-title small">Serving Charlotte Businesses and Families</h2>
            <ul className="audience-list">
              {audience.map((a) => (
                <li key={a.title}>
                  <strong>{a.title}</strong>
                  <span>{a.desc}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="side-stack">
            {reviews.map((r) => (
              <figure className="quote-card white" key={r.author}>
                <Quote size={26} className="quote-mark" />
                <div className="quote-stars" aria-label="5 stars">
                  {[0, 1, 2, 3, 4].map((i) => <Star key={i} size={14} fill="currentColor" />)}
                </div>
                <blockquote>{r.text}</blockquote>
                <figcaption><strong>{r.author}</strong> · {r.date}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="page-container">
          <div className="section-label">Areas We Serve</div>
          <h2 className="section-title small">Charlotte and the Surrounding Region</h2>
          <p className="section-sub">
            Because everything is handled online, we work with clients across the Charlotte
            region and throughout the United States.
          </p>
          <ul className="area-list">
            {areas.map((a) => <li key={a}><MapPin size={15} /> {a}</li>)}
          </ul>
        </div>
      </section>

      <ProcessSteps />

      <section className="page-section">
        <div className="page-container faq-wrap">
          <div>
            <div className="section-label">FAQ</div>
            <h2 className="section-title small">Charlotte Clients Ask</h2>
            <p className="section-sub">
              Have another question? <Link to="/contact">Send us a message</Link> and we'll get
              back to you.
            </p>
          </div>
          <div className="faq-list">
            {faqs.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Looking for an accountant in Charlotte?" />
    </>
  )
}

export default CharlottePage
