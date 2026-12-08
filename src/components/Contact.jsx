import { useState } from 'react'
import { ArrowUpRight, CheckCircle2, Mail, MessageCircle, Send } from 'lucide-react'
import { brand, getWhatsAppUrl } from '../config/brand'
import Reveal from './Reveal'

const enquiryTypes = ['General Enquiry', 'Consultation Booking', 'Brand Promotion', 'Collaboration', 'Other']

export default function Contact() {
  const [notice, setNotice] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const name = formData.get('name').trim()
    const email = formData.get('email').trim()
    const type = formData.get('type')
    const message = formData.get('message').trim()
    const subject = encodeURIComponent(`${type} — Raj Wealth Journey`)
    const body = encodeURIComponent(`Hello Raj,\n\n${message}\n\nName: ${name}\nEmail: ${email}\nEnquiry type: ${type}`)
    setNotice('Your email draft is ready. Review it in your email app before sending.')
    window.location.href = `mailto:${brand.email}?subject=${subject}&body=${body}`
  }

  return (
    <section className="section contact-section" id="contact">
      <div className="section-shell">
        <Reveal className="contact-heading">
          <div><div className="section-kicker"><span>06</span> THE NEXT STEP IS YOURS</div><h2>Let&apos;s<br />connect<span className="green-period">.</span></h2></div>
          <p>Have a question, a thoughtful idea or something you&apos;d like to explore together? My inbox is open.</p>
        </Reveal>
        <div className="contact-layout">
          <Reveal className="contact-details">
            <a className="contact-method" href={`mailto:${brand.email}`}><span className="contact-method-icon"><Mail size={18} /></span><span><small>EMAIL</small><b>{brand.email}</b></span><ArrowUpRight size={16} /></a>
            <a className="contact-method contact-phone" href={`tel:+91${brand.phone.replace(/\D/g, '')}`}><span className="contact-method-icon"><MessageCircle size={18} /></span><span><small>PHONE / WHATSAPP</small><b>{brand.phone}</b><em>Tap to call</em></span></a>
            <div className="contact-social-actions">
              <a href={getWhatsAppUrl('Hi Raj, I would like to connect with you.')} target="_blank" rel="noreferrer"><MessageCircle size={16} /> WhatsApp</a>
              <a href={brand.socials.instagram.url} target="_blank" rel="noreferrer"><ArrowUpRight size={16} /> Instagram</a>
            </div>
            <div className="contact-response"><span className="status-dot" /> Typically responds within 1–2 days</div>
          </Reveal>
          <Reveal className="contact-form-wrap" delay={0.1}>
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-heading"><span>WRITE A NOTE</span><Send size={15} /></div>
              <div className="form-row">
                <label>Your name<input name="name" type="text" autoComplete="name" placeholder="How should I address you?" maxLength="80" required /></label>
                <label>Email address<input name="email" type="email" autoComplete="email" placeholder="you@example.com" maxLength="254" required /></label>
              </div>
              <label>What can I help with?
                <select name="type" defaultValue="" required>
                  <option value="" disabled>Select an enquiry type</option>
                  {enquiryTypes.map((type) => <option key={type} value={type}>{type}</option>)}
                </select>
              </label>
              <label>Your message<textarea name="message" rows="4" maxLength="2000" placeholder="A little context helps me get back to you…" required /></label>
              <div className="form-submit-row">
                <button className="button button-primary" type="submit">Prepare email <ArrowUpRight size={15} /></button>
                <span>Opens a draft in your email app</span>
              </div>
              {notice && <p className="form-notice" role="status"><CheckCircle2 size={15} />{notice}</p>}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
