import { ArrowRight, BadgeIndianRupee, Building2, Handshake, Megaphone, Sparkles } from 'lucide-react'
import { brand } from '../config/brand'
import Reveal from './Reveal'

const opportunities = [
  { icon: Megaphone, label: 'Instagram promotions' },
  { icon: BadgeIndianRupee, label: 'Finance brand collaborations' },
  { icon: Sparkles, label: 'IPO & financial awareness campaigns' },
  { icon: Handshake, label: 'Sponsored content enquiries' },
  { icon: Building2, label: 'Business partnerships' },
]

export default function Collaborations() {
  const subject = encodeURIComponent('Brand Collaboration Enquiry – Raj Wealth Journey')
  const body = encodeURIComponent('Hello Raj,\n\nI would like to discuss a brand collaboration with Raj Wealth Journey.\n\nBrand / organisation:\nCampaign details:\nPreferred timeline:\n\nRegards,')
  const emailHref = `mailto:${brand.email}?subject=${subject}&body=${body}`

  return (
    <section className="section collaboration-section" id="collaborations">
      <div className="section-shell">
        <Reveal className="collab-panel">
          <div className="collab-copy">
            <div className="section-kicker"><span>05</span> GOOD WORK, TOGETHER</div>
            <h2>Let&apos;s<br />collaborate<span className="green-period">.</span></h2>
            <p>Looking to connect with an engaged finance-focused audience? Raj Wealth Journey is open to relevant brand collaborations and promotional opportunities.</p>
            <a className="button button-primary" href={emailHref}>Discuss a collaboration <ArrowRight size={16} /></a>
          </div>
          <div className="collab-opportunities">
            <span className="collab-list-title">OPEN TO IDEAS LIKE</span>
            {opportunities.map(({ icon: Icon, label }) => (
              <div className="collab-opportunity" key={label}><span><Icon size={17} /></span><b>{label}</b><ArrowRight size={15} /></div>
            ))}
            <div className="collab-email"><span>REACH OUT DIRECTLY</span><a href={`mailto:${brand.email}`}>{brand.email}</a></div>
          </div>
          <div className="collab-decoration" aria-hidden="true"><i /><i /><i /><i /></div>
        </Reveal>
      </div>
    </section>
  )
}
