import { useState } from 'react'
import { LuArrowUpRight, LuMail, LuMapPin, LuCodeXml, LuUserRound, LuPause, LuPlay } from 'react-icons/lu'
import { SiReact, SiPython, SiNodedotjs, SiMongodb, SiLangchain, SiGit, SiOpenai, SiJavascript, SiVite, SiSocketdotio } from 'react-icons/si'
import portrait from '../assets/hero-portrait.png'
import { Reveal, Socials } from './Shared'
import { pointerMotion } from '../pointerMotion'
import './Hero.css'

const stack = [
  [SiPython, 'Python'], [SiReact, 'React'], [SiNodedotjs, 'Node.js'],
  [SiLangchain, 'LangChain'], [SiOpenai, 'OpenAI'], [SiMongodb, 'MongoDB'], [SiGit, 'Git'],
  [SiJavascript, 'JavaScript'], [SiVite, 'Vite'], [SiSocketdotio, 'Socket.IO'],
]

function TechStrip() {
  const [paused, setPaused] = useState(false)
  const logos = stack.map(([Icon, name]) => (
    <li key={name}><Icon aria-hidden="true" />{name}</li>
  ))
  return (
    <Reveal className="tech-strip" data-paused={paused}>
      <div className="ticker-window">
        <div className="ticker">
          <ul className="stack" aria-label="Tech stack">{logos}</ul>
          <ul className="stack" aria-hidden="true">{logos}</ul>
        </div>
      </div>
      <button className="ticker-control" aria-label={paused ? 'Play tech stack' : 'Pause tech stack'}
        onClick={() => setPaused(!paused)}>
        {paused ? <LuPlay /> : <LuPause />}
      </button>
    </Reveal>
  )
}

const profile = [
  <><b>const</b> sumit = {'{'}</>,
  <>  name: <em>"Sumit Kumar Sahoo"</em>,</>,
  <>  focus: [<em>"GenAI"</em>, <em>"Web"</em>],</>,
  <>  stack: [<em>"Python"</em>, <em>"React"</em>,</>,
  <>          <em>"LangChain"</em>, <em>"Node.js"</em>],</>,
  <>  basedIn: <em>"West Bengal, India"</em>,</>,
  <>  openToInternships: <b>true</b></>,
  <>{'}'}</>,
]

function CodeProfile() {
  return (
    <div className="code-profile">
      <div className="code-bar"><span aria-hidden="true" />sumit.js</div>
      <code>
        {profile.map((line, i) =>
          <span className="code-line" key={i} style={{ '--line-number': i }} data-number={i + 1}>{line}</span>
        )}
      </code>
    </div>
  )
}

function Portrait() {
  const [showCode, setShowCode] = useState(false)
  return (
    <div className="portrait" {...pointerMotion} data-code={showCode}
      onKeyDown={e => { if (e.key === 'Escape') setShowCode(false) }}>
      <div className="sun">
        <img alt="Sumit Kumar Sahoo" src={portrait} fetchPriority="high" aria-hidden={showCode} />
      </div>
      <div className="profile-back" id="profile-code" aria-hidden={!showCode}>
        <CodeProfile />
      </div>
      <svg className="sketch" viewBox="0 0 500 500" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path className="ink-line" pathLength="1" d="M20 117C29 83 95 59 94 89C93 113 37 93 70 62Q93 40 157 56" />
        <path className="ink-line arrow-tip" pathLength="1" d="M143 39L158 56L138 68" />
        <path className="twinkle" fill="currentColor" d="M413 51Q414 78 438 79Q416 83 413 108Q411 84 387 81Q411 77 413 51ZM450 34Q450 50 464 51Q451 53 450 67Q448 54 435 52Q448 49 450 34Z" strokeWidth="1.4"/>
        <path transform="translate(-18 9)" d="M82 383l-19 8M90 395l-15 17M101 403l-5 15" strokeWidth="4.5" />
      </svg>
      <span className="sticker react" aria-hidden="true"><SiReact /></span>
      <span className="sticker python" aria-hidden="true">
        <svg width="0" height="0"><linearGradient id="python" x1="0" y1="0" x2="1" y2="1">
          <stop offset="50%" stopColor="#3475aa" /><stop offset="50%" stopColor="#ffca37" />
        </linearGradient></svg>
        <SiPython fill="url(#python)" />
      </span>
      <button type="button" className="profile-toggle" aria-controls="profile-code" aria-expanded={showCode}
        onClick={() => setShowCode(!showCode)}>
        {showCode ? <><LuUserRound /> Portrait</> : <><LuCodeXml /> Code view</>}
      </button>
    </div>
  )
}

export default function Hero() {
  return (
    <section id="hero">
      <div className="wrap introduction">
        <div className="intro-copy">
          <div className="availability">Open to internships &amp; collaborations</div>
          <h1>Hi, I’m <span className="accent">Sumit<svg viewBox="0 0 252 20" fill="currentColor" aria-hidden="true">
            <path d="M2 15Q87 -8 245 7Q253 9 248 12Q116 5 6 20Q0 20 2 15" />
          </svg></span>.</h1>
          <p className="role">GenAI &amp; Web Developer</p>
          <p className="intro-text">I’m a computer science student building AI-powered tools and full-stack web apps with Python, LangChain and React.</p>
          <div className="actions">
            <a className="button primary" href="#portfolio">View Projects <LuArrowUpRight /></a>
            <a className="button outline" href="#contact"><LuMail /> Get in Touch</a>
          </div>
          <div className="intro-links">
            <Socials />
            <span><LuMapPin /> West Bengal, India</span>
          </div>
        </div>
        <Portrait />
      </div>
      <TechStrip />
    </section>
  )
}
