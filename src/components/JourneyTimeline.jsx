import { motion } from 'framer-motion'

const milestones = [
  { year: '2021', title: 'The first step', text: 'Started learning how India’s equity markets work and built a foundation through curiosity.' },
  { year: '2022', title: 'A wider lens', text: 'Explored company fundamentals, market cycles and the ideas behind long-term investing.' },
  { year: '2023', title: 'Learning in public', text: 'Began sharing observations, IPO explainers and lessons from the market journey.' },
  { year: '2024', title: 'A growing community', text: 'Connected with a finance-curious community across Instagram and Telegram.' },
  { year: '2026', title: 'Still becoming', text: 'Continuing to research, learn and make market concepts easier to understand.' },
]

export default function JourneyTimeline() {
  return (
    <div className="timeline" aria-label="Raj Wealth Journey timeline from 2021 to 2026">
      <div className="timeline-track" aria-hidden="true"><span /></div>
      {milestones.map((item, index) => (
        <motion.article
          className="timeline-item"
          key={item.year}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.5, delay: index * 0.09 }}
        >
          <span className="timeline-dot" />
          <span className="timeline-year">{item.year}</span>
          <h3>{item.title}</h3>
          <p>{item.text}</p>
        </motion.article>
      ))}
    </div>
  )
}
