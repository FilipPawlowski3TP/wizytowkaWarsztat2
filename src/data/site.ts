// Dane firmy — wszystko w jednym miejscu, łatwe do podmiany dla realnego klienta.
// UWAGA: poniższe dane kontaktowe mają charakter WYŁĄCZNIE DEMONSTRACYJNY.

export interface OpeningHour {
  days: string;
  hours: string;
}

export interface SocialLink {
  label: string;
  href: string;
}

export const site = {
  name: 'MOTION AUTO',
  tagline: 'Nowoczesny serwis samochodowy',
  descriptionShort:
    'Nowoczesny serwis samochodowy we Wrocławiu. Rzetelna diagnostyka, kompleksowa obsługa aut osobowych i jasna komunikacja na każdym etapie naprawy.',
  phone: '+48 500 600 700',
  phoneHref: 'tel:+48500600700',
  email: 'kontakt@motionauto-demo.pl',
  address: 'ul. Przemysłowa 14',
  city: 'Wrocław',
  googleMapsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=ul.%20Przemys%C5%82owa%2014%2C%20Wroc%C5%82aw',
  openingHours: [
    { days: 'Poniedziałek – Piątek', hours: '08:00–17:00' },
    { days: 'Sobota', hours: '08:00–13:00' },
  ] as OpeningHour[],
  socials: [
    { label: 'Facebook', href: '#' },
    { label: 'Instagram', href: '#' },
  ] as SocialLink[],
  colors: {
    canvas: '#F7F8FA',
    mist: '#EDF0F3',
    white: '#FFFFFF',
    navy: '#172333',
    navySoft: '#26384B',
    accent: '#315E85',
    accentSoft: '#E4EDF5',
    ink: '#192633',
    // Specyfikacja podaje #697582 — minimalnie przyciemnione do #677380,
    // żeby tekst drugorzędny spełniał WCAG AA (4.5:1) na tle #F7F8FA.
    muted: '#677380',
    line: '#DDE2E7',
  },
  seo: {
    title: 'MOTION AUTO — Nowoczesny serwis samochodowy we Wrocławiu',
    description:
      'Profesjonalny serwis samochodowy, rzetelna diagnostyka i kompleksowa obsługa aut osobowych we Wrocławiu. Sprawdź, jak wygląda wizyta w MOTION AUTO.',
    ogImage: '/images/hero-workshop.jpg',
  },
  demoNote:
    'Strona demonstracyjna — wzór z portfolio. Dane kontaktowe są przykładowe.',
} as const;

export type Site = typeof site;
