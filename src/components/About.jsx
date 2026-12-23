import avatar from '../assets/avatar.png'
import { Heading, Resume, Reveal } from './Shared'

function Stat({ label, value }) {
  return (
    <div>
      <dt>{label}</dt>
      <dd>
        {Array.from(value, (char, index) => /\d/.test(char) ? (
          <span className="digit" key={index}>
            <span style={{ '--order': index }}>
              <span aria-hidden="true" data-steps={'0123456789'.slice(0, Number(char)).split('').join('\n')} />
              {char}
            </span>
          </span>
        ) : char)}
      </dd>
    </div>
  )
}

export default function About() {
  return (
    <section id="testimonials" className="block tinted">
      <div className="wrap about">
        <Reveal className="desk">
          <img src={avatar} alt="Illustration of Sumit at his desk" loading="lazy" />
          <svg viewBox="0 0 1024 682" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" aria-hidden="true">
            <path pathLength="1" d="M463 463C442 434 487 432 463 400" />
            <path pathLength="1" d="M481 462C454 425 514 425 479 380" />
            <path pathLength="1" d="M499 463C480 440 518 436 500 411" />
          </svg>
        </Reveal>
        <div>
          <Heading label="About me">I’m Sumit Kumar Sahoo</Heading>
          <p>I’m studying Computer Science and Engineering at Brainware University in West Bengal, India. I’m interested in how people use AI in everyday tasks, from improving a resume to finding answers in a conversation.</p>
          <p>I work across the stack, from Python and LangChain to the React interfaces people use. I speak English, Hindi and Bengali.</p>
          <Reveal as="dl" className="stats">
            <Stat label="CGPA" value="9.72" />
            <Stat label="Projects" value="7+" />
            <Stat label="Tech domains" value="3+" />
          </Reveal>
          <Resume />
        </div>
      </div>
    </section>
  )
}
