import { ArrowUpRight } from 'lucide-react'
import logo from '../assets/innotec-logo.png'
import { navItems } from '../data/siteContent'

export function Navigation() {
  return (
    <header className="site-header">
      <a className="brand" href="#top" aria-label="INNO.TEC home">
        <img src={logo} alt="INNO.TEC" />
        <span>Automated Handling Systems</span>
      </a>
      <nav className="main-nav" aria-label="Navigazione principale">
        {navItems.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>
      <a className="nav-cta" href="#contatti">
        <span>Contatti</span>
        <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
      </a>
    </header>
  )
}
