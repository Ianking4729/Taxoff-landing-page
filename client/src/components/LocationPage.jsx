import { Link } from 'react-router-dom'
import { ArrowRight, Check, MapPin, Quote, Star } from 'lucide-react'
import Seo from './Seo'
import PageHeader from './PageHeader'
import ProcessSteps from './ProcessSteps'
import CtaBand from './CtaBand'

// Shared layout for every location page (Charlotte, Florida, California...).
// Each page passes its own content in `data`; see src/pages/locations/.
function LocationPage({ data }) {
  return (
    <>
      <Seo path={data.path} />

      <PageHeader
        label={data.label}
        title={data.title}
        sub={data.sub}
        crumbs={[{ label: 'Locations' }, { label: data.crumb }]}
      >
        <div className="page-header-meta">
          {data.badges.map((b) => (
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
            <div className="section-label">{data.introLabel}</div>
            <h2 className="section-title">{data.introTitle}</h2>
          </div>
          <div className="intro-text">
            {data.intro.map((p, i) => <p key={i}>{p}</p>)}
          </div>
        </div>
      </section>

      <section className="page-section alt">
        <div className="page-container">
          <div className="section-label">{data.servicesLabel}</div>
          <h2 className="section-title">Everything Your Finances Need, in One Place</h2>
          <div className="offering-grid">
            {data.services.map((s) => (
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
          <div className="section-label">{data.factsLabel}</div>
          <h2 className="section-title">{data.factsTitle}</h2>
          <div className="fact-grid">
            {data.facts.map((f) => (
              <article className="fact-card" key={f.title}>
                <span className="fact-figure">{f.figure}</span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
                {f.source && (
                  <a className="fact-source" href={f.source} target="_blank" rel="noreferrer">
                    Source: {f.sourceLabel}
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
            <h2 className="section-title small">{data.audienceTitle}</h2>
            <ul className="audience-list">
              {data.audience.map((a) => (
                <li key={a.title}>
                  <strong>{a.title}</strong>
                  <span>{a.desc}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="side-stack">
            {data.reviews.map((r) => (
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
          <h2 className="section-title small">{data.areasTitle}</h2>
          <p className="section-sub">{data.areasSub}</p>
          <ul className="area-list">
            {data.areas.map((a) => <li key={a}><MapPin size={15} /> {a}</li>)}
          </ul>
        </div>
      </section>

      <ProcessSteps />

      <section className="page-section">
        <div className="page-container faq-wrap">
          <div>
            <div className="section-label">FAQ</div>
            <h2 className="section-title small">{data.faqTitle}</h2>
            <p className="section-sub">
              Have another question? <Link to="/contact">Send us a message</Link> and we'll get
              back to you.
            </p>
          </div>
          <div className="faq-list">
            {data.faqs.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title={data.ctaTitle} />
    </>
  )
}

export default LocationPage
