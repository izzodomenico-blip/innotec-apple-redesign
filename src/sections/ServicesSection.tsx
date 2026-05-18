import { SectionHeader } from '../components/SectionHeader'
import { services } from '../data/siteContent'

export function ServicesSection() {
  return (
    <section className="content-section" id="servizi">
      <div className="container">
        <SectionHeader
          eyebrow="Servizi"
          title="Un presidio completo: progettazione, costruzione, installazione e assistenza."
          copy="La homepage organizza l'offerta in moduli chiari, pronti per diventare pagine dedicate nella fase successiva del redesign."
        />
        <div className="service-grid">
          {services.map((service) => {
            const Icon = service.icon

            return (
              <article className="service-card" key={service.title}>
                <Icon size={24} strokeWidth={1.8} aria-hidden="true" />
                <h3>{service.title}</h3>
                <p>{service.text}</p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
