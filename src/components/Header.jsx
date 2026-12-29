import { navLinks, store } from '../config.js'
import WhatsAppButton from './WhatsAppButton.jsx'

export default function Header() {
  return (
    <header className="header">
      <div className="container header__row">
        <a className="brand" href="#inicio">
          <img src="/favicon.svg" alt="" width="40" height="40" />
          {store.name}
        </a>
        <nav className="header__nav" aria-label="Principal">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>{link.label}</a>
          ))}
        </nav>
        <WhatsAppButton className="button button--small">WhatsApp</WhatsAppButton>
      </div>
    </header>
  )
}
