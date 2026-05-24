import type {
  NavItem,
  StatItem,
  WhyItem,
  GalleryImage,
  Review,
  ContactItem,
  FaqItem,
  ChatConfig,
  ServiceCategory,
  DaySchedule,
  MenuCategory,
  ImageMap,
  HeroContent,
  ImprintData,
} from './types';
import { t } from './get-ui-text';

// Switch to true when local /images/*.webp files are ready
export const USE_LOCAL_IMAGES = false;

// ---------------------------------------------------------------------------
// HERO
// ---------------------------------------------------------------------------
export const HERO: HeroContent = {
  title: 'Bergmann Yoga Berlin',
  subtitle: 'Yoga-Studio im Herzen von Berlin. Wir bieten Kurse für Anfänger und Fortgeschrittene — Hatha, Vinyasa und Yin Yoga. Kleine Gruppen, erfahrene Lehrerinnen, entspannte Atmosphäre. Erste Stunde kostenlos.',
  layout: 'full',
};

// ---------------------------------------------------------------------------
// IMAGES
// ---------------------------------------------------------------------------
export const IMAGES: ImageMap = {
  hero: '/images/hero.webp',
  about: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&q=80',
  gallery: [
    '/images/gallery-1.webp',
    '/images/gallery-2.webp',
    '/images/gallery-3.webp',
    '/images/gallery-4.webp',
    '/images/gallery-5.webp',
    '/images/gallery-6.webp',
  ],
  logo: '',
};

// ---------------------------------------------------------------------------
// NAVIGATION
// ---------------------------------------------------------------------------
export const NAV_ITEMS: NavItem[] = [
  { label: t().nav.home,     href: '#hero'     },
  { label: t().nav.services, href: '#services' },
  { label: t().nav.reviews,  href: '#reviews'  },
  { label: t().nav.contact,  href: '#contact'  },
];

// ---------------------------------------------------------------------------
// STATS
// ---------------------------------------------------------------------------
export const STATS: StatItem[] = [];

// ---------------------------------------------------------------------------
// WHY US
// ---------------------------------------------------------------------------
export const WHY_ITEMS: WhyItem[] = [
  { id: '1', icon: '⭐', title: t().whyUs.q1Title, description: t().whyUs.q1Desc },
  { id: '2', icon: '⚡', title: t().whyUs.q2Title, description: t().whyUs.q2Desc },
  { id: '3', icon: '💰', title: t().whyUs.q3Title, description: t().whyUs.q3Desc },
  { id: '4', icon: '🛡️', title: t().whyUs.q4Title, description: t().whyUs.q4Desc },
];

// ---------------------------------------------------------------------------
// SERVICE CATEGORIES (templateType: 'services')
// ---------------------------------------------------------------------------
export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: '1',
    name: 'Hatha Yoga',
    items: [
      {
        id: '1-1',
        name: 'Hatha Yoga für Anfänger',
        description: 'Sanfte Einführung in klassische Yoga-Haltungen und Atemübungen. Ideal für Einsteiger ohne Vorkenntnisse.',
        price: 'Ab 18 €',
        icon: '🧘',
      },
      {
        id: '1-2',
        name: 'Hatha Yoga Fortgeschrittene',
        description: 'Vertiefende Praxis für Erfahrene — intensivere Asanas, Pranayama und Meditation.',
        price: 'Ab 20 €',
        icon: '🌿',
      },
    ],
  },
  {
    id: '2',
    name: 'Vinyasa Yoga',
    items: [
      {
        id: '2-1',
        name: 'Vinyasa Flow',
        description: 'Dynamische Abfolge von Bewegungen im Atemrhythmus. Stärkt Körper und Geist, fördert Flexibilität.',
        price: 'Ab 20 €',
        icon: '🔥',
      },
      {
        id: '2-2',
        name: 'Power Vinyasa',
        description: 'Kraftvolle und schweisstreibende Vinyasa-Sequenzen für alle, die sich körperlich herausfordern möchten.',
        price: 'Ab 22 €',
        icon: '💪',
      },
    ],
  },
  {
    id: '3',
    name: 'Yin Yoga & Entspannung',
    items: [
      {
        id: '3-1',
        name: 'Yin Yoga',
        description: 'Langsame, meditative Praxis mit langen Haltepositionen zur tiefen Dehnung und inneren Ruhe.',
        price: 'Ab 18 €',
        icon: '🌙',
      },
      {
        id: '3-2',
        name: 'Yoga Nidra & Tiefenentspannung',
        description: 'Geführte Entspannungsreise zwischen Wachen und Schlafen — tiefe Erholung für Körper und Seele.',
        price: 'Ab 16 €',
        icon: '✨',
      },
    ],
  },
];

// ---------------------------------------------------------------------------
// SCHEDULE (templateType: 'schedule')
// ---------------------------------------------------------------------------
export const SCHEDULE: DaySchedule[] = [];

// ---------------------------------------------------------------------------
// MENU CATEGORIES (templateType: 'menu')
// ---------------------------------------------------------------------------
export const MENU_CATEGORIES: MenuCategory[] = [];

// ---------------------------------------------------------------------------
// REVIEWS
// ---------------------------------------------------------------------------
export const REVIEWS: Review[] = [];

// ---------------------------------------------------------------------------
// CONTACT
// ---------------------------------------------------------------------------
export const CONTACT_ITEMS: ContactItem[] = [
  { icon: '📍', title: t().contact.address, lines: ['Prenzlauer Allee 15, 10405 Berlin'] },
  { icon: '📞', title: t().contact.phone,   lines: ['+49 30 987 654 32'] },
  { icon: '✉️', title: t().contact.email,   lines: ['info@bergmann-yoga.de'] },
  { icon: '🕐', title: t().contact.hours,   lines: ['Mo–Fr: 09:00–18:00 Uhr', 'Sa–So: Geschlossen'] },
];

// ---------------------------------------------------------------------------
// FAQ
// ---------------------------------------------------------------------------
export const FAQ_ITEMS: FaqItem[] = [
  {
    id: '1',
    question: 'Muss ich Vorkenntnisse haben, um an einem Kurs teilzunehmen?',
    answer: 'Nein, Vorkenntnisse sind nicht erforderlich. Wir bieten Kurse für alle Niveaus an — von Anfängern bis hin zu Fortgeschrittenen. Sag uns einfach beim Anmelden, wo du stehst, und wir empfehlen den passenden Kurs.',
  },
  {
    id: '2',
    question: 'Was soll ich zur ersten Stunde mitbringen?',
    answer: 'Bequeme Sportkleidung und wenn möglich eine eigene Yogamatte. Matten können bei uns auch ausgeliehen werden. Komm am besten 10 Minuten vor Kursbeginn, damit wir dich in Ruhe willkommen heißen können.',
  },
  {
    id: '3',
    question: 'Wie groß sind die Kursgruppen?',
    answer: 'Wir legen großen Wert auf kleine Gruppen mit maximal 10–12 Teilnehmenden, damit unsere Lehrerinnen jedem Teilnehmer die nötige Aufmerksamkeit und individuelle Betreuung schenken können.',
  },
  {
    id: '4',
    question: 'Wie kann ich meine erste kostenlose Stunde buchen?',
    answer: 'Schreib uns einfach eine E-Mail an info@bergmann-yoga.de oder ruf uns unter +49 30 987 654 32 an. Wir finden gemeinsam einen passenden Termin für deine erste kostenlose Probestunde.',
  },
  {
    id: '5',
    question: 'Gibt es Kurspakete oder Monatsmitgliedschaften?',
    answer: 'Ja, wir bieten neben Einzelstunden auch 10er-Karten sowie Monatspakete an, die dir eine deutliche Ersparnis gegenüber dem Einzelpreis bieten. Frag uns gerne nach den aktuellen Konditionen.',
  },
];

// ---------------------------------------------------------------------------
// CHAT CONFIG
// ---------------------------------------------------------------------------
export const CHAT_CONFIG: ChatConfig = {
  greeting: t().chat.greeting,
  quickReplies: [
    {
      id: '1',
      label: 'Probestunde buchen',
      response: 'Sehr gerne! Deine erste Stunde ist kostenlos. Schreib uns an info@bergmann-yoga.de oder ruf uns an unter +49 30 987 654 32 — wir finden einen passenden Termin für dich.',
    },
    {
      id: '2',
      label: 'Kursangebot',
      response: 'Wir bieten Hatha Yoga, Vinyasa Flow und Yin Yoga an — für Anfänger und Fortgeschrittene. Alle Kurse finden in kleinen Gruppen mit max. 10–12 Personen statt. Welcher Stil interessiert dich?',
    },
    {
      id: '3',
      label: 'Öffnungszeiten',
      response: 'Unser Studio ist Montag bis Freitag von 09:00 bis 18:00 Uhr geöffnet. Am Wochenende sind wir leider geschlossen. Du erreichst uns telefonisch oder per E-Mail während der Öffnungszeiten.',
    },
    {
      id: '4',
      label: 'Preise & Pakete',
      response: 'Einzelstunden starten ab 16 €. Wir bieten außerdem 10er-Karten und Monatspakete zu attraktiven Konditionen an. Kontaktiere uns für ein individuelles Angebot!',
    },
  ],
  fallbackResponse: 'Vielen Dank für deine Nachricht! Wir melden uns so schnell wie möglich bei dir. Du kannst uns auch direkt unter +49 30 987 654 32 oder info@bergmann-yoga.de erreichen.',
};

// --------------------------------------------------------
// IMPRINT (populated by site generator for DE; null otherwise)
// --------------------------------------------------------
export const IMPRINT = {
  ownerFullName:      'Anna Bergmann',
  companyLegalForm:   'Einzelunternehmer',
  vatId:              'DE987654321',
  registrationNumber: '',
  impressumEmail:     'impressum@bergmann-yoga.de',
  address:            'Prenzlauer Allee 15, 10405 Berlin',
  phone:              '+49 30 987 654 32',
  businessName:       'Bergmann Yoga Berlin',
} as const;