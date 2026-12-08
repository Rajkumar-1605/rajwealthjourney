import { ArrowUpRight } from 'lucide-react'
import { brand } from '../config/brand'

const currentYear = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="section-shell">
        <div className="footer-main">
          <div>
            <a className="wordmark footer-wordmark" href="#home"><span className="brand-mark" aria-hidden="true"><span /></span><span className="wordmark-copy">RAJ <b>WEALTH</b><small>JOURNEY</small></span></a>
            <p className="footer-tagline">Learn. Research. Understand. Grow.</p>
          </div>
          <div className="footer-links">
            <div><span>EXPLORE</span><a href="#about">My journey</a><a href="#expertise">What I cover</a><a href="#consultation">Consultation</a></div>
            <div><span>FOLLOW ALONG</span>{Object.values(brand.socials).map((social) => <a key={social.label} href={social.url} target="_blank" rel="noreferrer">{social.label} <ArrowUpRight size={12} /></a>)}</div>
          </div>
          <a className="footer-email" href={`mailto:${brand.email}`}>{brand.email}<ArrowUpRight size={15} /></a>
        </div>
        <div className="footer-disclaimer"><span>IMPORTANT NOTE</span><p>{brand.disclaimer}</p></div>
        <div className="footer-bottom"><span>© {currentYear} RAJ WEALTH JOURNEY. ALL RIGHTS RESERVED.</span><a href="#home">BACK TO TOP ↑</a><span>MADE FOR THE LONG GAME.</span></div>
      </div>
    </footer>
  )
}
