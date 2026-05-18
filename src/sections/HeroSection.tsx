import { ArrowRight, CheckCircle2 } from 'lucide-react'
import heroImage from '../assets/innotec-prodotti.jpg'
import { heroHighlights, heroStats } from '../data/siteContent'

export function HeroSection() {
  return (
    <section className="hero-section" id="top">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">INNO.TEC SRL</p>
          <h1>Automazione industriale per material handling ad alte prestazioni.</h1>
          <p className="hero-lead">
            Progettiamo, realizziamo e integriamo sistemi di movimentazione industriale per rendere piu veloci,
            sicuri e controllabili i cicli produttivi e logistici.
          </p>
          <div className="hero-actions">
            <a className="primary-link" href="#servizi">
              <span>Esplora i servizi</span>
              <ArrowRight size={18} strokeWidth={2} aria-hidden="true" />
            </a>
            <a className="secondary-link" href="#inno-cell">
              INNO.CELL
            </a>
          </div>
          <ul className="highlight-list" aria-label="Competenze principali">
            {heroHighlights.map((item) => (
              <li key={item}>
                <CheckCircle2 size={18} aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="hero-visual" aria-label="Impianto industriale INNO.TEC">
          <img src={heroImage} alt="Sistema di movimentazione industriale INNO.TEC" />
          <div className="hero-note">
            <span>Metodo end-to-end</span>
            <strong>Dal layout alla messa in funzione</strong>
          </div>
        </div>
      </div>

      <div className="container stat-strip" aria-label="Indicatori sintetici">
        {heroStats.map((stat) => (
          <div className="stat-item" key={stat.label}>
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
