import sectorsImage from '../assets/innotec-settori.jpg'
import { SectionHeader } from '../components/SectionHeader'
import { sectors } from '../data/siteContent'

export function SectorsSection() {
  return (
    <section className="content-section soft-band" id="settori">
      <div className="container split-layout">
        <div>
          <SectionHeader
            eyebrow="Settori"
            title="Soluzioni per contesti produttivi e logistici diversi."
            copy="La competenza nasce nell'industria del bianco e si estende a farmaceutico, logistica integrata e applicazioni industriali personalizzate."
          />
          <div className="sector-grid">
            {sectors.map((sector) => {
              const Icon = sector.icon

              return (
                <article className="sector-card" key={sector.title}>
                  <div className="card-icon">
                    <Icon size={22} strokeWidth={1.8} aria-hidden="true" />
                  </div>
                  <div>
                    <h3>{sector.title}</h3>
                    <p>{sector.text}</p>
                    <ul>
                      {sector.tags.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
        <div className="image-panel">
          <img src={sectorsImage} alt="Impianto industriale con sistemi di movimentazione" />
        </div>
      </div>
    </section>
  )
}
