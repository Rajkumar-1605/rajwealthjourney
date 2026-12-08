import { ArrowRight, Check, Clock3, ShieldCheck } from 'lucide-react'
import { brand, getConsultationMessage, getWhatsAppUrl } from '../config/brand'
import Reveal from './Reveal'

const inclusions = [
  'One-to-one discussion',
  'Stock market-related doubts',
  'IPO-related queries',
  'General investing & trading concepts',
  'Educational guidance and market understanding',
]

export default function Consultation() {
  return (
    <section className="section consultation-section" id="consultation">
      <div className="section-shell consultation-shell">
        <Reveal className="consultation-copy">
          <div className="section-kicker"><span>04</span> ONE-TO-ONE SESSION</div>
          <h2>Need clarity in<br />the stock market<span className="green-period">?</span></h2>
          <p>Have questions about the stock market, IPOs, investing or trading? Let&apos;s discuss your doubts in a one-to-one session.</p>
          <div className="consultation-trust"><ShieldCheck size={17} /><span>A focused, educational conversation.<br /><b>No promises. Just a clearer perspective.</b></span></div>
        </Reveal>
        <Reveal delay={0.12}>
          <article className="pricing-card">
            <div className="pricing-topline"><span>PERSONAL CONSULTATION</span><span className="pricing-dot" /></div>
            <div className="price-row"><span className="rupee">₹</span><strong>{brand.consultationFee}</strong><span className="price-period">INR<br />PER SESSION</span></div>
            <div className="duration-line"><Clock3 size={15} /> {brand.consultationDuration} · One-to-one</div>
            <div className="pricing-divider" />
            <p className="includes-label">YOUR SESSION INCLUDES</p>
            <ul className="includes-list">{inclusions.map((item) => <li key={item}><span><Check size={12} /></span>{item}</li>)}</ul>
            <a className="button button-primary pricing-button" href={getWhatsAppUrl(getConsultationMessage())} target="_blank" rel="noreferrer">Book your call <ArrowRight size={16} /></a>
            <p className="pricing-disclaimer">Educational discussion only. Not personalized investment advice or a guarantee of returns.</p>
          </article>
        </Reveal>
      </div>
    </section>
  )
}
