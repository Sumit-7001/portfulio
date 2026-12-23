import { LuArrowUp } from 'react-icons/lu'
import { Brand } from './Shared'

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <Brand />
        <span>© {new Date().getFullYear()} Sumit Kumar Sahoo</span>
        <a className="text-link" href="#hero">Back to top <LuArrowUp /></a>
      </div>
    </footer>
  )
}
