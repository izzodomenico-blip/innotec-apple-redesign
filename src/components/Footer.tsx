import logo from '../assets/innotec-logo.png'

export function Footer() {
  return (
    <footer className="site-footer">
      <div>
        <img src={logo} alt="INNO.TEC" />
        <p>Automazione industriale e sistemi di movimentazione per processi produttivi e logistici.</p>
      </div>
      <a href="#top">Torna su</a>
    </footer>
  )
}
