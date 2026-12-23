import { FaGithub, FaLinkedin } from 'react-icons/fa6'
import { LuMail, LuDownload } from 'react-icons/lu'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import resume from '../../Sumit_Sahoo_GenAI_WebDeveloper_Resume.pdf?url'

export function Brand() {
  return <a className="brand" href="#hero" aria-label="Sumit, home">
    <svg width="36" height="36" viewBox="0 0 36 36" fill="currentColor" aria-hidden="true">
      <path d="M12 2h23l-6 8H12l-2 3h16c6 0 8 5 5 10l-8 11H0l6-8h17l2-3H9c-6 0-8-5-5-10Z" />
    </svg>
    Sumit<span>.</span>
  </a>
}

export function Resume() {
  return <a className="button dark resume" href={resume} download="Sumit_Sahoo_GenAI_WebDeveloper_Resume.pdf">
    Resume <LuDownload />
  </a>
}

export function Socials() {
  return <div className="socials">
    <a href="https://github.com/Sumit-7001" aria-label="GitHub" target="_blank" rel="noreferrer"><FaGithub /></a>
    <a href="https://www.linkedin.com/in/sumit-sahoo-207516326/" aria-label="LinkedIn" target="_blank" rel="noreferrer"><FaLinkedin /></a>
    <a href="mailto:sahoosumit7001@gmail.com" aria-label="Email"><LuMail /></a>
  </div>
}

export function Reveal({ as: Tag = 'div', order = 0, style, ...props }) {
  const [ref, visible] = useScrollAnimation()
  return <Tag {...props} ref={ref} data-revealed={visible}
    style={{ ...style, '--delay': order * 70 + 'ms' }} />
}

export function Heading({ label, children }) {
  return <Reveal className="section-title">
    <span className="eyebrow">{label}</span>
    <h2>{children}<span className="accent">.</span></h2>
  </Reveal>
}
