import innoCellDetail from '../assets/inno-cell-detail.png'
import innoCellImage from '../assets/inno-cell.jpg'
import { SectionHeader } from '../components/SectionHeader'
import { innoCellPillars } from '../data/siteContent'

export function InnoCellSection() {
  return (
    <section className="content-section dark-band" id="inno-cell">
      <div className="container inno-cell-layout">
        <div>
          <SectionHeader
            eyebrow="INNO.CELL"
            title="Innovative automation handling oltre il semplice automatismo."
            copy="Una cella intelligente, modulare e integrata con software di produzione e logistica interna, progettata per aumentare efficienza e flessibilita."
          />
          <div className="inno-cell-points">
            {innoCellPillars.map((pillar) => {
              const Icon = pillar.icon

              return (
                <article className="inno-point" key={pillar.title}>
                  <Icon size={22} strokeWidth={1.8} aria-hidden="true" />
                  <div>
                    <h3>{pillar.title}</h3>
                    <p>{pillar.text}</p>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
        <div className="inno-cell-media">
          <img className="main-machine" src={innoCellImage} alt="INNO.CELL automazione industriale" />
          <img className="detail-machine" src={innoCellDetail} alt="Dettaglio modulo INNO.CELL" />
        </div>
      </div>
    </section>
  )
}
