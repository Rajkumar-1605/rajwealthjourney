import { ArrowUpRight, Code2, Compass, LineChart } from 'lucide-react'
import Reveal from './Reveal'
import JourneyTimeline from './JourneyTimeline'

export default function About() {
  return (
    <section className="section about-section" id="about">
      <div className="section-shell">
        <Reveal className="section-heading about-heading">
          <div className="section-kicker"><span>01</span> THE STORY SO FAR</div>
          <h2>Behind Raj<br className="desktop-break" /> Wealth Journey<span className="green-period">.</span></h2>
        </Reveal>
        <div className="about-intro">
          <Reveal className="about-copy">
            <p className="about-lead">Markets are complex. Learning doesn&apos;t have to be.</p>
            <p>I&apos;m <strong>Rajkumar Jittaaboyini</strong> — a software professional, trader and investor who began exploring the Indian stock market in 2021.</p>
            <p>What started as curiosity grew into a hands-on learning journey across equities, IPOs, company fundamentals and market trends. Today, I share what I learn to help others approach the markets with more context and confidence.</p>
            <a className="text-link" href="#expertise">What I&apos;m learning <ArrowUpRight size={15} /></a>
          </Reveal>
          <Reveal className="about-pillars" delay={0.12}>
            <div className="pillar"><span><Code2 size={17} /></span><div><b>A software mindset</b><small>Structured. Curious. Always iterating.</small></div></div>
            <div className="pillar"><span><LineChart size={17} /></span><div><b>A market learner</b><small>Research before reaction.</small></div></div>
            <div className="pillar"><span><Compass size={17} /></span><div><b>A long-term view</b><small>Understanding over shortcuts.</small></div></div>
          </Reveal>
        </div>
        <Reveal className="timeline-wrap">
          <div className="timeline-heading"><span>THE JOURNEY</span><span>2021 <i /> 2026</span></div>
          <JourneyTimeline />
        </Reveal>
      </div>
    </section>
  )
}
