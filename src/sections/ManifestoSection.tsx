import { manifestoCards } from '../data/siteContent'
import { SectionHeader } from '../components/SectionHeader'

export function ManifestoSection() {
  return (
    <section className="content-section" id="manifesto">
      <div className="container">
        <SectionHeader
          eyebrow="Manifesto"
          title="Velocizzare, ottimizzare e automatizzare."
          copy="Una base chiara per raccontare cosa fa INNO.TEC: soluzioni tecniche costruite sul processo, non prodotti standard calati dall'alto."
        />
        <div className="manifesto-grid">
          {manifestoCards.map((card) => {
            const Icon = card.icon

            return (
              <article className="info-card" key={card.title}>
                <Icon size={24} strokeWidth={1.8} aria-hidden="true" />
                <h3>{card.title}</h3>
                <p>{card.text}</p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
