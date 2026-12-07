export type ServiceIcon =
  | 'wrench'
  | 'diagnostics'
  | 'droplet'
  | 'brake'
  | 'drive'
  | 'climate';

export interface Service {
  icon: ServiceIcon;
  title: string;
  description: string;
}

export const services: Service[] = [
  {
    icon: 'wrench',
    title: 'Mechanika samochodowa',
    description:
      'Codzienne naprawy, wymiana podzespołów i usuwanie usterek — sprawnie i bez niespodzianek.',
  },
  {
    icon: 'diagnostics',
    title: 'Diagnostyka komputerowa',
    description:
      'Sprawdzimy, co dokładnie dzieje się z autem, i jasno wyjaśnimy wyniki.',
  },
  {
    icon: 'droplet',
    title: 'Serwis olejowy i filtry',
    description:
      'Wymiana oleju, filtrów i płynów eksploatacyjnych wraz z kontrolą stanu auta.',
  },
  {
    icon: 'brake',
    title: 'Układ hamulcowy i zawieszenie',
    description:
      'Klocki, tarcze, amortyzatory i elementy zawieszenia — dla pewnej, bezpiecznej jazdy.',
  },
  {
    icon: 'drive',
    title: 'Rozrząd i układ napędowy',
    description:
      'Wymiana rozrządu, sprzęgła i elementów napędu oraz kontrola ich stanu.',
  },
  {
    icon: 'climate',
    title: 'Klimatyzacja i elektronika',
    description:
      'Serwis klimatyzacji oraz diagnostyka i naprawy układów elektrycznych.',
  },
];
