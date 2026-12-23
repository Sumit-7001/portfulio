import { useEffect, useRef, useState } from 'react'
import { LuCheck, LuCopy, LuMail, LuPhone, LuArrowUpRight } from 'react-icons/lu'
import { Heading, Reveal, Socials } from './Shared'

const details = [
  [LuMail, 'Email', 'sahoosumit7001@gmail.com', 'mailto:'],
  [LuPhone, 'Phone', '+91 7001340696', 'tel:'],
]

function PaperPlane() {
  const route = 'M5 44 C60 84 154 44 120 17 C87 -9 48 79 163 63 Q202 58 241 28'
  return (
    <svg className="flight" viewBox="0 0 280 82" fill="none" aria-hidden="true">
      <mask id="flight-trail">
        <path d={route} pathLength="1" stroke="white" strokeWidth="6" strokeDasharray="1" />
      </mask>
      <path d={route} mask="url(#flight-trail)" stroke="#ffbc98" strokeWidth="2" strokeDasharray="5 8" strokeLinecap="round" />
      <g className="plane" style={{ offsetPath: 'path("' + route + '")' }}>
        <path d="M-22 -20L28 0L-22 20L-16 2Z" fill="currentColor" />
        <path d="M-16 2L28 0L-8 8L-16 15Z" fill="#ffb785" />
        <path d="M-16 2L28 0L-9 6L-16 15Z" fill="#ad3706" />
      </g>
    </svg>
  )
}

export default function Contact() {
  const [notice, setNotice] = useState('')
  const timer = useRef(null)
  useEffect(() => () => clearTimeout(timer.current), [])

  async function copy(value, label) {
    clearTimeout(timer.current)
    try {
      await navigator.clipboard.writeText(value)
      setNotice(label + ' copied!')
    } catch {
      setNotice('Copy unavailable. Select the text to copy it manually.')
    }
    timer.current = setTimeout(() => setNotice(''), 3000)
  }

  return (
    <section className="block" id="contact">
      <div className="wrap contact">
        <div>
          <Heading label="Contact">Let’s work together</Heading>
          <p>I’m open to internships and collaborations in AI and web development.</p>
          <Reveal className="contact-action">
            <a className="button primary" href="mailto:sahoosumit7001@gmail.com">Say hello <LuArrowUpRight /></a>
            <PaperPlane />
          </Reveal>
        </div>
        <div className="details">
          {details.map(([Icon, label, value, prefix], index) =>
            <Reveal className="detail" key={label} order={index + 1}>
              <a href={prefix + value.replaceAll(' ', '')}><Icon />{value}</a>
              <button aria-label={'Copy ' + label} title={'Copy ' + label} onClick={() => copy(value.replaceAll(' ', ''), label)}>
                {notice === label + ' copied!' ? <LuCheck className="copied" /> : <LuCopy />}
              </button>
            </Reveal>
          )}
          <Socials />
          <div className="notice" role="status">{notice}</div>
        </div>
      </div>
    </section>
  )
}
