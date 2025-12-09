import { Job, JobCategory, FAQItem } from './types';

export const NAVIGATION_LINKS = [
  { label: 'Startseite', path: '/' },
  { label: 'Stellenangebote', path: '/jobs' },
  { label: 'Für Arbeitgeber', path: '/arbeitgeber' },
  { label: 'Für Bewerber', path: '/bewerber' },
];

export const MOCK_JOBS: Job[] = [
  {
    id: '1',
    title: 'Gesundheits- und Krankenpfleger (m/w/d) Intensivstation',
    employer: 'Universitätsklinikum Berlin-Mitte',
    location: 'Berlin',
    type: 'Vollzeit',
    category: JobCategory.NURSING,
    salaryRange: '3.800€ - 5.200€',
    postedDate: '2023-10-24',
    description: 'Wir suchen erfahrene Pflegekräfte für unsere interdisziplinäre Intensivstation. Bieten modernste Ausstattung und Fortbildungen.',
    isFeatured: true,
  },
  {
    id: '2',
    title: 'Altenpfleger (m/w/d) Wohnbereichsleitung',
    employer: 'Seniorenresidenz Sonnenschein',
    location: 'München',
    type: 'Vollzeit',
    category: JobCategory.ELDERLY_CARE,
    salaryRange: '4.200€ - 4.900€',
    postedDate: '2023-10-23',
    description: 'Übernehmen Sie Verantwortung in einer herzlichen Atmosphäre. Leitungserfahrung gewünscht.',
    isFeatured: true,
  },
  {
    id: '3',
    title: 'Medizinische Fachangestellte (MFA) (m/w/d)',
    employer: 'Gemeinschaftspraxis Dr. Müller & Kollegen',
    location: 'Hamburg',
    type: 'Teilzeit',
    category: JobCategory.MEDICAL_ASSISTANT,
    salaryRange: 'Tarifgebunden',
    postedDate: '2023-10-22',
    description: 'Verstärken Sie unser Team am Empfang und im Labor. Geregelte Arbeitszeiten ohne Wochenenddienst.',
  },
  {
    id: '4',
    title: 'Physiotherapeut (m/w/d) Reha-Zentrum',
    employer: 'RehaVital Köln',
    location: 'Köln',
    type: 'Vollzeit',
    category: JobCategory.THERAPY,
    salaryRange: '3.400€ - 4.100€',
    postedDate: '2023-10-20',
    description: 'Arbeiten Sie mit modernsten Geräten und einem motivierten Team in der orthopädischen Rehabilitation.',
  },
  {
    id: '5',
    title: 'Pflegehelfer (m/w/d) Ambulanter Dienst',
    employer: 'Caritas Pflege mobil',
    location: 'Stuttgart',
    type: 'Minijob',
    category: JobCategory.ELDERLY_CARE,
    salaryRange: '16,50€ / Std',
    postedDate: '2023-10-25',
    description: 'Unterstützen Sie Senioren in ihrem häuslichen Umfeld. Führerschein Klasse B erforderlich.',
  }
];

export const HERO_TEXT = {
  title: "Ihre Zukunft in der Pflege beginnt hier",
  subtitle: "Die führende Jobbörse für Gesundheitsberufe in Deutschland. Verbinden Sie sich noch heute mit Top-Arbeitgebern.",
  cta: "Jobs finden"
};

// SEO & GEO Optimized Content
export const SEO_TEXT_HOME = `
### Warum Gesundheitspflege-Stellenangebote.de?

Der Arbeitsmarkt im Gesundheitswesen ist dynamisch und anspruchsvoll. Unsere Plattform hat sich darauf spezialisiert, qualifizierte Fachkräfte mit seriösen Arbeitgebern zusammenzubringen. Egal ob **Krankenhaus**, **Altenheim**, **ambulante Pflege** oder **Arztpraxis** – wir decken das gesamte Spektrum ab.

#### Aktuelle Trends in der Pflegebranche

Die Nachfrage nach Pflegepersonal in Deutschland ist auf einem Rekordhoch. Arbeitgeber bieten zunehmend attraktive Benefits wie:
*   **Flexible Arbeitszeitmodelle** zur besseren Vereinbarkeit von Familie und Beruf.
*   **Überdurchschnittliche Bezahlung** und Willkommensprämien.
*   **Fort- und Weiterbildungsmöglichkeiten**, z.B. zur Fachkraft für Intensivpflege oder Praxisanleitung.

Unsere Algorithmen sorgen dafür, dass Bewerber genau die Stellen finden, die zu ihrer Qualifikation und ihren Wünschen passen.
`;

export const EMPLOYER_CONTENT = `
### Rekrutierungslösungen für das Gesundheitswesen

Der Fachkräftemangel ist die größte Herausforderung für medizinische Einrichtungen. Wir bieten Ihnen gezielte Reichweite in der Zielgruppe.

#### Ihre Vorteile als Arbeitgeber
1.  **Zielgerichtete Ansprache**: Ihre Anzeige erreicht ausschließlich Pflege- und Medizinfachpersonal.
2.  **Employer Branding**: Präsentieren Sie Ihre Einrichtung mit Bildern, Videos und detaillierten Beschreibungen.
3.  **Active Sourcing**: Zugriff auf unsere Bewerberdatenbank (Premium-Feature).

#### Wen wir erreichen
Unsere Plattform wird täglich von Tausenden Fachkräften besucht, darunter:
*   Gesundheits- und Krankenpfleger
*   Altenpfleger und Pflegefachfrauen/-männer
*   Operationstechnische Assistenten (OTA)
*   Hebammen und Entbindungspfleger
*   Physiotherapeuten und Ergotherapeuten
`;

export const EMPLOYEE_CONTENT = `
### Karrierewegweiser für Pflegekräfte

Die Möglichkeiten in der Pflege sind vielfältig wie nie zuvor. Ob Sie frisch aus der Ausbildung kommen oder Jahrzehnte Erfahrung mitbringen – der Markt gehört Ihnen.

#### Beliebte Berufsfelder und Gehälter
*   **Intensivpflege**: Hohe Verantwortung wird oft mit Zulagen honoriert. Gehälter liegen oft zwischen 3.800€ und 5.000€ brutto.
*   **Altenpflege**: Mit der generalistischen Ausbildung steigen auch hier die Gehälter und Karrierechancen (z.B. Wohnbereichsleitung).
*   **Zeitarbeit / Leasing**: Viele Pflegekräfte wechseln in die Zeitarbeit für mehr Flexibilität und oft höhere Stundenlöhne.

#### Tipps für Ihre Bewerbung
Ein moderner Lebenslauf und ein kurzes, prägnantes Anschreiben sind der Schlüssel. Nutzen Sie unser Portal, um Ihr Profil hinterlegen und sich mit einem Klick zu bewerben.
`;

export const FAQ_ITEMS: FAQItem[] = [
  {
    question: "Ist die Nutzung für Bewerber kostenlos?",
    answer: "Ja, für Arbeitnehmer ist die Suche, Registrierung und Bewerbung auf unserer Plattform zu 100% kostenlos."
  },
  {
    question: "Wie aktuell sind die Stellenangebote?",
    answer: "Unsere Stellenanzeigen werden täglich aktualisiert. Angebote, die älter als 30 Tage sind, werden automatisch überprüft oder deaktiviert."
  },
  {
    question: "Welche Qualifikationen werden am meisten gesucht?",
    answer: "Besonders hoch ist der Bedarf an examinierten Pflegefachkräften (3-jährige Ausbildung), aber auch Pflegehelfer (1-jährige Ausbildung) und spezialisierte Fachkräfte für Intensivmedizin oder OP-Dienst werden deutschlandweit dringend gesucht."
  },
  {
    question: "Kann ich mich auch ohne Lebenslauf bewerben?",
    answer: "Einige Arbeitgeber bieten 'Express-Bewerbungen' an. Für höher qualifizierte Positionen empfehlen wir jedoch immer einen vollständigen Lebenslauf hochzuladen."
  }
];
