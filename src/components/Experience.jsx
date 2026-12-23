import { useEffect, useRef, useState } from 'react'
import { LuCodeXml, LuGraduationCap } from 'react-icons/lu'
import { Heading } from './Shared'
import './Experience.css'

const timeline = [
  {
    company: 'Brainware University',
    date: '2024 — 2028 (Expected)',
    role: 'B.Tech in Computer Science & Engineering',
    desc: 'Currently pursuing B.Tech CSE with a CGPA of 9.72/10. Focusing on AI/ML, Data Structures & Algorithms, and Web Development.',
    badge: 'education',
  },
  {
    company: 'AI Resume Analyzer',
    date: 'Apr 2025 — Mar 2026',
    role: 'Full-Stack AI Project',
    desc: 'Developed an AI-based resume analyzer providing feedback on skills, ATS score, and improvement suggestions. Used React.js, Node.js, Python, and OpenAI API.',
    badge: 'project',
  },
  {
    company: 'AI Chatbot — LangChain',
    date: '2025',
    role: 'AI/ML Project',
    desc: 'Built a chatbot using Python and LangChain with integrated LLM models for answering user queries. Implemented embeddings for semantic search.',
    badge: 'project',
  },
  {
    company: 'E-Commerce Grocery Website',
    date: 'Nov 2024 — Jan 2025',
    role: 'Web Development Project',
    desc: 'Created a full-featured e-commerce grocery platform using React.js, HTML, CSS, and JavaScript with responsive design and dynamic product management.',
    badge: 'project',
  },
];

// Each stop holds the car still while its card is being read.
const stops = [
  { x: 15, arrive: 0.10, leave: 0.26 },
  { x: 38, arrive: 0.35, leave: 0.51 },
  { x: 61, arrive: 0.60, leave: 0.76 },
  { x: 84, arrive: 0.85, leave: 0.95 },
]

function positionAt(progress) {
  let from = 5
  let start = 0
  for (const stop of stops) {
    if (progress < stop.arrive) {
      const t = (progress - start) / (stop.arrive - start)
      return from + (stop.x - from) * t * t * (3 - 2 * t)
    }
    if (progress <= stop.leave) return stop.x
    from = stop.x
    start = stop.leave
  }
  return from + 4 * (progress - start) / (1 - start)
}

export default function Experience() {
  const section = useRef(null)
  const stage = useRef(null)
  const [active, setActive] = useState(0)

  useEffect(() => {
    const track = section.current
    const panel = stage.current
    let frame
    let position = 5
    let target = position

    function move() {
      position += (target - position) * 0.1
      if (Math.abs(target - position) < 0.02) position = target
      panel.style.setProperty('--car', position + '%')
      setActive(Math.max(0, stops.findLastIndex(stop => position >= stop.x - 0.5)))
      frame = position === target ? null : requestAnimationFrame(move)
    }

    function drive() {
      const distance = track.offsetHeight - panel.offsetHeight
      if (distance <= 0) return
      const offset = parseFloat(getComputedStyle(panel).top) - track.getBoundingClientRect().top
      // Drive up to the first stop on entry so the Journey link opens on a card.
      const progress = Math.min(1, Math.max(0, 0.1 + 0.9 * offset / distance))
      target = positionAt(progress)
      if (!frame && position !== target) frame = requestAnimationFrame(move)
    }

    const observer = new ResizeObserver(drive)
    observer.observe(track)
    window.addEventListener('scroll', drive, { passive: true })
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', drive)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <section className="journey" id="experience" ref={section}>
      <div className="journey-sticky" ref={stage}>
        <Heading label="My journey">Education &amp; Experience</Heading>
        <div className="journey-stage">
          <div className="journey-road" aria-hidden="true">
            <div className="journey-track">
              {stops.map(({ x }, i) =>
                <img className="journey-pin" key={x} data-reached={i <= active}
                  style={{ left: x + '%' }} src="/images/milestone_marker.png" alt="" />
              )}
              <img className="journey-light" src="/images/traffic_light.png" alt="" />
              <img className="journey-car" src="/images/user_car.png" alt="" />
            </div>
          </div>
          <ol className="journey-cards">
            {timeline.map((item, i) => (
              <li key={item.company} className="journey-card"
                data-state={i === active ? 'active' : i < active ? 'passed' : 'upcoming'}
                style={{ '--stop': stops[i].x + '%' }}>
                <h3>{item.role}</h3>
                <strong>{item.company}</strong>
                <div className="journey-meta">
                  <span>{item.badge === 'education' ? <LuGraduationCap /> : <LuCodeXml />}{item.badge}</span>
                  {item.date}
                </div>
                <p>{item.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
