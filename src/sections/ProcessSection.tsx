import { SectionHeader } from '../components/SectionHeader'
import { processSteps } from '../data/siteContent'

export function ProcessSection() {
  return (
    <section className="content-section process-section" id="processo">
      <div className="container">
        <SectionHeader
          eyebrow="Processo"
          title="Dal flusso reale alla linea funzionante."
          copy="Un percorso lineare per rendere leggibile il metodo INNO.TEC e preparare contenuti piu ricchi senza irrigidire l'architettura."
        />
        <div className="process-list">
          {processSteps.map((step) => (
            <article className="process-step" key={step.phase}>
              <span>{step.phase}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
