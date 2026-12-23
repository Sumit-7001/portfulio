import { useState } from 'react'
import { LuArrowUpRight, LuFileCheck2, LuSparkles, LuBot, LuMessageCircleMore } from 'react-icons/lu'
import { Heading, Reveal } from './Shared'
import { pointerMotion } from '../pointerMotion'
import bingo from '../assets/project-pixel-bingo.png'
import store from '../assets/project-markethub.png'
import dashboard from '../assets/project-markethub-admin.png'
import portfolio from '../assets/portfolio-preview.png'
import login from '../assets/project-login-system.png'

const projects = [
  {
    title: 'Pixel Bingo',
    category: 'Web',
    tools: ['React', 'Node.js', 'Socket.IO'],
    desc: 'Play against the computer or invite friends to a live match. Complete five lines on a 5×5 board to win.',
    img: bingo,
    link: 'https://bingo-game-rho-one.vercel.app/home',
    previewLink: 'https://bingo-game-git-main-sumit-7001s-projects.vercel.app/home',
    color: '#bfece4',
  },
  {
    title: 'AI Resume Analyzer',
    category: 'AI',
    tools: ['Python', 'React', 'Node.js', 'OpenAI'],
    desc: 'Reviews a resume, estimates its ATS score and suggests ways to highlight relevant skills.',
    art: <><LuFileCheck2 /><LuSparkles /></>,
    color: '#ffe1cb',
  },
  {
    title: 'MarketHub Store',
    tools: ['React', 'JavaScript', 'CSS'],
    desc: 'A responsive storefront with product search, category browsing and a shopping cart.',
    img: store,
    category: 'Web',
    link: 'https://e-shop-project-six.vercel.app/',
    color: '#e1dcf6',
  },
  {
    title: 'LangChain Chatbot',
    category: 'AI',
    tools: ['Python', 'LangChain', 'Embeddings'],
    desc: 'Finds information by meaning using embeddings, then uses a language model to answer questions.',
    art: <><LuBot /><LuMessageCircleMore /></>,
    color: '#cae9df',
  },
  {
    title: 'MarketHub Dashboard',
    tools: ['React', 'JavaScript', 'CSS'],
    desc: 'Gives store admins a view of revenue, orders, conversion rates and low stock alerts.',
    img: dashboard,
    category: 'Web',
    link: 'https://e-shop-project-six.vercel.app/admin',
    color: '#d4e6fd',
  },
  {
    title: 'Developer Portfolio',
    tools: ['React', 'Vite', 'CSS'],
    desc: 'My personal website with project filters and an interactive timeline of my studies and builds.',
    img: portfolio,
    category: 'Web',
    link: 'https://portfulio-beryl.vercel.app/',
    color: '#ffe6ab',
  },
  {
    title: 'Login & Authentication',
    tools: ['React', 'CSS', 'Vercel'],
    desc: 'Sign-up and login flows for users and admins with email verification and a four-digit MPIN.',
    img: login,
    category: 'Web',
    link: 'https://frontend-phi-rosy-97.vercel.app/login',
    color: '#f9dce1',
  },
]

export default function Portfolio() {
  const [filter, setFilter] = useState('All')
  const visible = projects.filter(p => filter === 'All' || p.category === filter)
  return (
    <section id="portfolio" className="block wrap">
      <div className="section-head">
        <Heading label="My work">Selected projects</Heading>
        <div className="filters" role="group" aria-label="Filter projects">
          {['All', 'AI', 'Web'].map(item =>
            <button key={item} aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}</button>
          )}
        </div>
      </div>
      <div className="grid" aria-live="polite">
        {visible.map((p, index) =>
          <Reveal as="article" className="project" key={filter + p.title} order={index % 3} {...pointerMotion}>
            <div className="preview" style={{ backgroundColor: p.color }} aria-hidden="true">
              {p.art ? <div className="art">{p.art}</div> : <img src={p.img} loading="lazy" alt="" />}
            </div>
            <div className="project-copy">
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
              <ul className="tags">{p.tools.map(tool => <li key={tool}>{tool}</li>)}</ul>
              <div className="project-links">
                <a className="text-link project-main" href={p.link || 'https://github.com/Sumit-7001'}
                  target="_blank" rel="noreferrer" aria-label={p.title + (p.link ? ' live demo' : ' GitHub profile')}>
                  {p.link ? 'Live demo' : 'GitHub profile'} <LuArrowUpRight />
                </a>
                {p.previewLink && (
                  <a className="text-link project-preview" href={p.previewLink} target="_blank" rel="noreferrer"
                    title="Requires Vercel sign-in">Vercel preview <LuArrowUpRight /></a>
                )}
              </div>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  )
}
