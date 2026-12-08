import { ArrowUpRight, CandlestickChart, ChartNoAxesCombined, CircleDollarSign, Search } from 'lucide-react'
import Reveal from './Reveal'

const services = [
  { number: '01', title: 'Stock market insights', text: 'Market trends, stock analysis and educational observations to add context to the day’s headlines.', icon: ChartNoAxesCombined, tag: 'MARKET CONTEXT' },
  { number: '02', title: 'IPO analysis', text: 'IPO overviews, subscription data, GMP context and listing-related updates — with risk in view.', icon: Search, tag: 'NEW ISSUES' },
  { number: '03', title: 'Long-term investing', text: 'Company fundamentals, business understanding and research principles for a longer horizon.', icon: CircleDollarSign, tag: 'THINK LONG TERM' },
  { number: '04', title: 'Trading & market learning', text: 'Technical analysis, price action and risk management concepts, explained for learning.', icon: CandlestickChart, tag: 'PROCESS OVER PREDICTION' },
]

export default function Services() {
  return (
    <section className="section expertise-section" id="expertise">
      <div className="section-shell">
        <Reveal className="section-heading expertise-heading">
          <div><div className="section-kicker"><span>02</span> WHAT I EXPLORE</div><h2>Make sense of<br />the moving parts<span className="green-period">.</span></h2></div>
          <p>Markets reward patience, context and continuous learning. Here are the areas I explore and share.</p>
        </Reveal>
        <div className="service-grid">
          {services.map(({ number, title, text, icon: Icon, tag }, index) => (
            <Reveal key={number} delay={index * 0.07}>
              <article className="service-card">
                <div className="service-card-top"><span className="service-icon"><Icon size={20} strokeWidth={1.6} /></span><span className="service-number">{number}</span></div>
                <h3>{title}</h3><p>{text}</p>
                <div className="service-card-foot"><span>{tag}</span><ArrowUpRight size={16} /></div>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal className="education-note"><span className="note-bullet" /><p>Everything here is shared for <strong>education and information</strong> — not as a buy or sell recommendation.</p></Reveal>
      </div>
    </section>
  )
}
