import { SectionHeader } from '../components/SectionHeader'
import { reliabilityNotes, trustItems } from '../data/siteContent'

export function TrustSection() {
  return (
    <section className="content-section" id="certificazioni">
      <div className="container">
        <SectionHeader
          eyebrow="Affidabilita"
          title="Certificazioni, sicurezza e continuita operativa."
          copy="La fiducia passa da processi documentati, impianti mantenibili e una relazione tecnica che continua dopo l'avviamento."
        />
        <div className="trust-grid">
          {trustItems.map((item) => {
            const Icon = item.icon

            return (
              <article className="trust-card" key={item.title}>
                <Icon size={24} strokeWidth={1.8} aria-hidden="true" />
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            )
          })}
        </div>
        <ul className="reliability-list">
          {reliabilityNotes.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}
