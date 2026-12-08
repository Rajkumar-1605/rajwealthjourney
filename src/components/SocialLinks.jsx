import { ArrowUpRight, AtSign, CirclePlay, Send } from 'lucide-react'
import { brand } from '../config/brand'
import Reveal from './Reveal'

const platforms = [
  { key: 'instagram', icon: AtSign, note: 'Daily ideas, reels & learning notes', color: 'instagram' },
  { key: 'telegram', icon: Send, note: 'Join the market learning community', color: 'telegram' },
  { key: 'youtube', icon: CirclePlay, note: 'Long-form explainers & updates', color: 'youtube' },
]

export default function SocialLinks() {
  return (
    <section className="section community-section" id="community">
      <div className="section-shell">
        <Reveal className="community-intro">
          <div><div className="section-kicker"><span>03</span> A COMMUNITY THAT LEARNS</div><h2>Let&apos;s grow<br />together<span className="green-period">.</span></h2></div>
          <p>Follow along for ideas, context and conversations from the market — shared to make learning a little more human.</p>
        </Reveal>
        <div className="social-grid">
          {platforms.map(({ key, icon: Icon, note, color }, index) => {
            const platform = brand.socials[key]
            return (
              <Reveal key={key} delay={index * 0.08}>
                <a className={`social-card social-${color}`} href={platform.url} target="_blank" rel="noreferrer">
                  <div className="social-card-top"><span className="social-icon"><Icon size={20} strokeWidth={1.7} /></span><ArrowUpRight size={17} /></div>
                  <span className="social-label">{platform.label.toUpperCase()}</span>
                  <strong>{platform.handle}</strong><span className="social-note">{note}</span>
                </a>
              </Reveal>
            )
          })}
        </div>
        <Reveal className="community-footnote"><span>GOOD QUESTIONS MAKE BETTER INVESTORS.</span><span>COME AS YOU ARE. KEEP LEARNING. <ArrowUpRight size={13} /></span></Reveal>
      </div>
    </section>
  )
}
