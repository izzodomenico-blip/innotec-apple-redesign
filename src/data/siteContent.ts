import type { LucideIcon } from 'lucide-react'
import {
  BadgeCheck,
  Boxes,
  BrainCircuit,
  ClipboardCheck,
  Factory,
  Headphones,
  Layers3,
  LifeBuoy,
  Move3d,
  PackageCheck,
  Pill,
  Recycle,
  RefreshCw,
  Ruler,
  ShieldCheck,
  SlidersHorizontal,
  Warehouse,
  Wrench,
  Zap,
} from 'lucide-react'

export type NavItem = {
  label: string
  href: string
}

export type IconCard = {
  title: string
  text: string
  icon: LucideIcon
}

export type Sector = IconCard & {
  tags: string[]
}

export type Service = IconCard

export type ProcessStep = {
  phase: string
  title: string
  text: string
}

export type ContactItem = {
  label: string
  value: string
  href?: string
}

export const navItems: NavItem[] = [
  { label: 'Manifesto', href: '#manifesto' },
  { label: 'Settori', href: '#settori' },
  { label: 'Servizi', href: '#servizi' },
  { label: 'Processo', href: '#processo' },
  { label: 'INNO.CELL', href: '#inno-cell' },
  { label: 'Certificazioni', href: '#certificazioni' },
]

export const heroHighlights = [
  'Material handling',
  'Automazione industriale',
  'Integrazione software',
]

export const heroStats = [
  { value: '4', label: 'settori industriali serviti' },
  { value: '24h', label: 'supporto tecnico per gli impianti' },
  { value: 'CE', label: 'approccio conforme e documentato' },
]

export const manifestoCards: IconCard[] = [
  {
    title: 'Visione',
    text: 'Diventare un riferimento nel material handling, aiutando le aziende a rendere i flussi produttivi piu veloci, sicuri e controllabili.',
    icon: BrainCircuit,
  },
  {
    title: 'Metodo',
    text: 'Partire dal processo reale, studiare il layout, simulare il funzionamento e costruire soluzioni coerenti con tempi, vincoli e obiettivi.',
    icon: Move3d,
  },
  {
    title: 'Continuita',
    text: "Seguire il cliente dalla fattibilita all'assistenza, con impianti progettati per rendimento, durata, manutenzione minima e scalabilita.",
    icon: LifeBuoy,
  },
]

export const sectors: Sector[] = [
  {
    title: 'Elettrodomestico',
    text: 'Linee di assemblaggio, dispositivi e sistemi di movimentazione per lavatrici, lavastoviglie, frigoriferi, forni e piani cottura.',
    icon: Factory,
    tags: ['Assembly line', 'Handling', 'Sicurezza operatore'],
  },
  {
    title: 'Distribuzione farmaceutica',
    text: 'Soluzioni impiantistiche costruite sul flusso logistico, pensate per aumentare produttivita, controllo e continuita di magazzino.',
    icon: Pill,
    tags: ['Picking', 'Tracciabilita', 'Magazzino'],
  },
  {
    title: 'Logistica e distribuzione',
    text: 'Tecnologie, consulenza e integrazione con sistemi esistenti per magazzini versatili, compatibili e facili da far evolvere.',
    icon: Warehouse,
    tags: ['Conveyor', 'Integrazione', 'Scalabilita'],
  },
  {
    title: 'Ecologico e packaging',
    text: 'Macchine e impianti personalizzati per ambienti industriali con esigenze specifiche di trasporto, selezione e trattamento.',
    icon: Recycle,
    tags: ['Personalizzazione', 'Automazione', 'Processo'],
  },
]

export const services: Service[] = [
  {
    title: 'Engineering',
    text: 'Analisi di fattibilita, studio layout e impostazione tecnica del sistema in collaborazione con il cliente.',
    icon: Ruler,
  },
  {
    title: 'Progettazione e sviluppo',
    text: 'Progettazione meccanica, elettrica e software orientata al ciclo produttivo e alle normative applicabili.',
    icon: Layers3,
  },
  {
    title: 'Costruzione',
    text: 'Assemblaggio di macchine e linee con tecnici qualificati, utensili aggiornati e controllo delle parti critiche.',
    icon: Wrench,
  },
  {
    title: 'Installazione e test',
    text: 'Montaggio presso il sito cliente, collaudo, messa in funzione e verifica del comportamento reale della linea.',
    icon: ClipboardCheck,
  },
  {
    title: 'Manutenzione',
    text: 'Contratti a singolo intervento o annuali per ridurre fermi improvvisi e mantenere continuita di produzione.',
    icon: SlidersHorizontal,
  },
  {
    title: 'Assistenza',
    text: 'Supporto tecnico meccanico, elettrico e software, anche da remoto tramite tele-service e diagnosi a distanza.',
    icon: Headphones,
  },
  {
    title: 'Revamping e relocation',
    text: 'Upgrade di impianti esistenti, adeguamento alle norme, trasporto e rimessa in funzione in nuove sedi.',
    icon: RefreshCw,
  },
  {
    title: 'Industria 5.0',
    text: 'Software di controllo, monitoraggio in tempo reale e interconnessione con sistemi di supervisione e cloud.',
    icon: Zap,
  },
]

export const processSteps: ProcessStep[] = [
  {
    phase: '01',
    title: 'Ascolto e mappatura',
    text: 'Raccolta delle esigenze, studio del flusso materiale e individuazione dei punti critici del processo.',
  },
  {
    phase: '02',
    title: 'Fattibilita e layout',
    text: "Definizione del progetto di massima, ordine di grandezza dell'investimento e verifica delle alternative.",
  },
  {
    phase: '03',
    title: 'Ingegnerizzazione',
    text: 'Sviluppo meccanico, elettrico e software con simulazione dei flussi manuali e automatici dove utile.',
  },
  {
    phase: '04',
    title: 'Realizzazione e collaudo',
    text: 'Costruzione, installazione in sito, messa in funzione e test delle prestazioni operative.',
  },
  {
    phase: '05',
    title: 'Assistenza continua',
    text: "Manutenzione programmata, interventi tecnici, tele-service e supporto post vendita per l'intero ciclo vita.",
  },
]

export const innoCellPillars: IconCard[] = [
  {
    title: 'Isola intelligente',
    text: "Una cella autonoma che comunica con il resto dell'infrastruttura produttiva e logistica.",
    icon: Boxes,
  },
  {
    title: 'Configurazione modulare',
    text: 'Funzioni adattabili alle richieste del cliente e ai diversi contesti di magazzino o produzione.',
    icon: PackageCheck,
  },
  {
    title: 'Flusso performante',
    text: 'Integrazione tra impianto, software e logistica interna per migliorare efficienza e risposta operativa.',
    icon: BrainCircuit,
  },
]

export const trustItems: IconCard[] = [
  {
    title: 'UNI EN 1090-1',
    text: 'Certificazione per la marcatura CE dei componenti strutturali in acciaio e alluminio.',
    icon: BadgeCheck,
  },
  {
    title: 'ISO 45001',
    text: 'Sistema di gestione orientato a salute, sicurezza, prevenzione e miglioramento continuo.',
    icon: ShieldCheck,
  },
  {
    title: 'Documentazione ESG',
    text: 'Presenza di documenti organizzativi, codice etico, whistleblowing e valutazione Synesgy.',
    icon: ClipboardCheck,
  },
]

export const reliabilityNotes = [
  'Progettazione secondo criteri meccanici, elettrici e software coerenti con le normative vigenti.',
  'Assistenza tecnica pre e post vendita, con opzioni di manutenzione programmata.',
  'Collaborazione continua con clienti, partner tecnici, universita e poli di ricerca.',
]

export const contactItems: ContactItem[] = [
  {
    label: 'Sede legale e operativa',
    value: 'Via Ettore Majorana, Snc - 81025 Marcianise (CE)',
  },
  {
    label: 'Telefono',
    value: '0823/459968',
    href: 'tel:+390823459968',
  },
  {
    label: 'Amministrazione',
    value: 'amministrazione@innotecsrl.eu',
    href: 'mailto:amministrazione@innotecsrl.eu',
  },
  {
    label: 'Ufficio tecnico commerciale',
    value: 'luigi.ausanio@innotecsrl.eu',
    href: 'mailto:luigi.ausanio@innotecsrl.eu',
  },
  {
    label: 'Ufficio tecnico meccanico',
    value: 'utm@innotecsrl.eu',
    href: 'mailto:utm@innotecsrl.eu',
  },
  {
    label: 'Ufficio tecnico elettrico',
    value: 'ute@innotecsrl.eu',
    href: 'mailto:ute@innotecsrl.eu',
  },
]
