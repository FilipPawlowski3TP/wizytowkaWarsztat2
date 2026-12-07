// Lekki lightbox galerii oparty o natywny <dialog>
// (darmowa obsługa Esc, blokada fokusu i przywracanie fokusu).
export function initGallery(): void {
  const dialog = document.querySelector<HTMLDialogElement>('[data-lightbox]');
  const image = dialog?.querySelector<HTMLImageElement>('[data-lightbox-image]');
  const closeButton = dialog?.querySelector<HTMLButtonElement>('[data-lightbox-close]');
  const prevButton = dialog?.querySelector<HTMLButtonElement>('[data-lightbox-prev]');
  const nextButton = dialog?.querySelector<HTMLButtonElement>('[data-lightbox-next]');
  const items = Array.from(
    document.querySelectorAll<HTMLButtonElement>('[data-gallery-item]'),
  );

  if (!dialog || !image || !closeButton || !prevButton || !nextButton || items.length === 0) {
    return;
  }

  let currentIndex = 0;

  const show = (index: number): void => {
    currentIndex = (index + items.length) % items.length;
    const button = items[currentIndex];
    const full = button.dataset.full ?? '';
    const alt = button.dataset.alt ?? '';
    image.src = full;
    image.alt = alt;
  };

  items.forEach((button, index) => {
    button.addEventListener('click', () => {
      show(index);
      dialog.showModal();
    });
  });

  closeButton.addEventListener('click', () => dialog.close());
  prevButton.addEventListener('click', () => show(currentIndex - 1));
  nextButton.addEventListener('click', () => show(currentIndex + 1));

  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });

  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') show(currentIndex - 1);
    if (event.key === 'ArrowRight') show(currentIndex + 1);
  });
}
