import { useEffect, useRef, useState } from 'react'
import { LuMenu, LuX } from 'react-icons/lu'
import { Brand, Resume } from './Shared'

const links = [
  ['hero', 'Home'], ['portfolio', 'Projects'], ['services', 'Skills'],
  ['experience', 'Journey'], ['testimonials', 'About'], ['contact', 'Contact'],
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('hero')
  const toggle = useRef(null)

  useEffect(() => {
    if (!open) return
    function closeOutside(event) {
      if (!event.target.closest('header')) setOpen(false)
    }
    document.addEventListener('pointerdown', closeOutside)
    document.addEventListener('focusin', closeOutside)
    return () => {
      document.removeEventListener('pointerdown', closeOutside)
      document.removeEventListener('focusin', closeOutside)
    }
  }, [open])

  useEffect(() => {
    const sections = links.map(([id]) => document.getElementById(id))
    function update() {
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      const current = sections.findLast(el => el.getBoundingClientRect().top < window.innerHeight * 0.35)
      setActive(atEnd ? 'contact' : current?.id || 'hero')
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <header onKeyDown={e => {
      if (e.key === 'Escape' && open) {
        setOpen(false)
        toggle.current.focus()
      }
    }}>
      <div className="wrap navbar" onClick={e => {
        if (e.target.closest('a')) setOpen(false)
      }}>
        <Brand />
        <button ref={toggle} type="button" className="menu" aria-label="Toggle navigation"
          aria-expanded={open} aria-controls="navigation" onClick={() => setOpen(!open)}>
          {open ? <LuX /> : <LuMenu />}
        </button>
        <nav id="navigation" className={open ? 'open' : ''} aria-label="Main">
          {links.map(([id, label]) =>
            <a key={id} href={'#' + id} aria-current={active === id ? 'location' : undefined}>{label}</a>
          )}
        </nav>
        <Resume />
      </div>
    </header>
  )
}
