import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowRight, ArrowUpRight, MoveUpRight } from 'lucide-react'
import { brand } from '../config/brand'

const chartPoints = '0,180 36,163 65,171 100,133 135,147 168,108 199,120 232,76 268,92 300,59 334,74 368,32 403,43 440,13'

export default function Hero() {
  const reduceMotion = useReducedMotion()

  return (
    <section className="hero-section" id="home">
      <div className="hero-glow" aria-hidden="true" />
      <div className="hero-grid">
        <div className="hero-copy">
          <motion.div
            className="eyebrow hero-eyebrow"
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
          >
            <span className="status-dot" /> BUILDING A MORE INFORMED INVESTOR
          </motion.div>
          <motion.h1
            initial={reduceMotion ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.18, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            Your journey to<br />
            <span className="headline-accent">smarter market</span><br />
            understanding<br className="mobile-headline-break" /> starts here.
          </motion.h1>
          <motion.p
            className="hero-subtitle"
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.65 }}
          >
            Exploring the stock market since 2021. Sharing insights on equities, IPOs, market trends and financial learning.
          </motion.p>
          <motion.div
            className="hero-actions"
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.48, duration: 0.6 }}
          >
            <a className="button button-primary" href="#about">Explore my journey <ArrowRight size={16} /></a>
            <a className="button button-quiet" href="#consultation">Book a consultation <ArrowUpRight size={16} /></a>
          </motion.div>
          <motion.div
            className="hero-proof"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.7 }}
          >
            <span className="proof-avatar" aria-hidden="true">RJ</span>
            <span><b>{brand.founder}</b><small>Software professional · Trader · Investor</small></span>
            <span className="proof-divider" />
            <span className="since-mark"><i /> Since 2021</span>
          </motion.div>
        </div>
        <motion.div
          className="hero-visual"
          initial={reduceMotion ? false : { opacity: 0, scale: 0.97, x: 16 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ delay: 0.25, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="portrait-frame">
            <div className="portrait-topline"><span>THE PERSON BEHIND THE JOURNEY</span><MoveUpRight size={15} /></div>
            <div className="portrait-image-wrap">
              <div className="portrait-placeholder" aria-hidden="true">
                <span className="placeholder-grid" />
                <span className="placeholder-orbit placeholder-orbit-one" />
                <span className="placeholder-orbit placeholder-orbit-two" />
                <span className="placeholder-initials">RJ</span>
                <span className="placeholder-caption">LEARN · RESEARCH · GROW</span>
              </div>
              <div className="portrait-caption"><span className="portrait-caption-kicker">LEARN WITH</span><strong>Rajkumar<br />Jittaaboyini</strong></div>
              <div className="portrait-stamp"><span className="stamp-dot" /><small>MARKET<br />JOURNEY</small></div>
            </div>
            <div className="portrait-bottomline"><span>INDIAN MARKETS · INDEPENDENT LEARNING</span><span className="online-indicator">● &nbsp;ACTIVE</span></div>
          </div>
          <div className="chart-card">
            <div className="chart-heading"><div><span className="chart-label">A JOURNEY IN PROGRESS</span><strong>Knowledge compounds.</strong></div><span className="chart-change"><MoveUpRight size={14} /> 2021 — 2026</span></div>
            <div className="chart-plot">
              <div className="chart-grid-lines"><i /><i /><i /><i /></div>
              <svg viewBox="0 0 440 205" role="img" aria-label="An illustrative upward market chart">
                <defs><linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#00e6a0" stopOpacity=".24" /><stop offset="100%" stopColor="#00e6a0" stopOpacity="0" /></linearGradient></defs>
                <polygon points={`0,205 ${chartPoints} 440,205`} fill="url(#chartFill)" />
                <polyline points={chartPoints} className="chart-line" />
                <circle cx="440" cy="13" r="4" className="chart-endpoint" />
              </svg>
              <span className="chart-note"><i /> A learning curve, not a promise of returns</span>
            </div>
            <div className="chart-years"><span>2021</span><span>2022</span><span>2023</span><span>2024</span><span>2026</span></div>
          </div>
          <div className="floating-note"><span className="note-icon"><ArrowUpRight size={16} /></span><span><b>Curiosity first.</b><small>Always keep learning.</small></span></div>
        </motion.div>
      </div>
      <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={14} /></a>
    </section>
  )
}
