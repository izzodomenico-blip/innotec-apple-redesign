import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react'
import { contactItems } from '../data/siteContent'

export function ContactSection() {
  return (
    <section className="contact-section" id="contatti">
      <div className="container contact-layout">
        <div className="contact-copy">
          <p className="eyebrow">Contatti</p>
          <h2>Parliamo del prossimo impianto.</h2>
          <p>
            Per richieste tecniche, commerciali o di assistenza, il team INNO.TEC puo essere raggiunto dalla sede
            di Marcianise o tramite gli uffici dedicati.
          </p>
          <div className="contact-actions">
            <a className="primary-link" href="mailto:amministrazione@innotecsrl.eu">
              <span>Scrivi una email</span>
              <Mail size={18} strokeWidth={2} aria-hidden="true" />
            </a>
            <a className="secondary-link" href="tel:+390823459968">
              <Phone size={17} strokeWidth={2} aria-hidden="true" />
              <span>Chiama</span>
            </a>
          </div>
        </div>

        <div className="contact-card">
          <div className="contact-card-heading">
            <MapPin size={24} strokeWidth={1.8} aria-hidden="true" />
            <div>
              <h3>INNO.TEC Italia</h3>
              <p>Sede legale e operativa</p>
            </div>
          </div>
          <dl>
            {contactItems.map((item) => (
              <div key={item.label}>
                <dt>{item.label}</dt>
                <dd>
                  {item.href ? <a href={item.href}>{item.value}</a> : item.value}
                </dd>
              </div>
            ))}
          </dl>
          <a className="text-link" href="https://innotecsrl.eu/inno-tec-italia/" target="_blank" rel="noreferrer">
            <span>Apri pagina contatti originale</span>
            <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
