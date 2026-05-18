import './App.css'
import { ContactSection } from './sections/ContactSection'
import { HeroSection } from './sections/HeroSection'
import { InnoCellSection } from './sections/InnoCellSection'
import { ManifestoSection } from './sections/ManifestoSection'
import { ProcessSection } from './sections/ProcessSection'
import { SectorsSection } from './sections/SectorsSection'
import { ServicesSection } from './sections/ServicesSection'
import { TrustSection } from './sections/TrustSection'
import { Footer } from './components/Footer'
import { Navigation } from './components/Navigation'

function App() {
  return (
    <div className="site-shell">
      <Navigation />
      <main>
        <HeroSection />
        <ManifestoSection />
        <SectorsSection />
        <ServicesSection />
        <ProcessSection />
        <InnoCellSection />
        <TrustSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}

export default App
