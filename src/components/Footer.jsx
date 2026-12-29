import { navLinks, store } from '../config.js'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__row">
        <p>© {new Date().getFullYear()} {store.name} Petshop</p>
        <nav aria-label="Rodapé">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>{link.label}</a>
          ))}
        </nav>
      </div>
    </footer>
  )
}
