export interface GalleryItem {
  src: string;
  alt: string;
  /** Szerokość kafelka w siatce 12-kolumnowej (desktop). */
  span: 5 | 7;
}

export const gallery: GalleryItem[] = [
  {
    src: '/images/gallery-interior.jpg',
    alt: 'Wnętrze nowoczesnego niezależnego warsztatu samochodowego',
    span: 7,
  },
  {
    src: '/images/gallery-inspection.jpg',
    alt: 'Mechanik sprawdzający koła samochodu na podnośniku w warsztacie',
    span: 5,
  },
  {
    src: '/images/gallery-lift.jpg',
    alt: 'Samochód uniesiony na podnośniku hydraulicznym w warsztacie',
    span: 5,
  },
  {
    src: '/images/gallery-diagnostics.jpg',
    alt: 'Profesjonalna diagnostyka komputerowa samochodu w warsztacie',
    span: 7,
  },
];
