import { bookingUrl } from './config.js';
const target = document.querySelector('#booking-action');
if (target && bookingUrl) {
  try {
    const url = new URL(bookingUrl);
    if (url.protocol === 'https:' && (url.hostname === 'smoobu.com' || url.hostname.endsWith('.smoobu.com'))) {
      const link = document.createElement('a');
      link.href = url.href;
      link.className = 'button';
      link.textContent = 'Consulter les disponibilités';
      target.append(link);
      document.querySelector('#booking-status').textContent = 'Consultez les disponibilités et réservez sur Smoobu.';
    }
  } catch { /* Conserver le message d’attente si la configuration est invalide. */ }
}

const dialog = document.querySelector('.gallery-dialog');
if (dialog) {
  const dialogImage = dialog.querySelector('img');
  const caption = dialog.querySelector('figcaption');
  const cards = [...document.querySelectorAll('[data-gallery-image]')];
  const photos = [...new Map(cards.map((card) => [card.dataset.galleryImage, card])).values()];
  let currentIndex = 0;
  const showPhoto = (index) => {
    currentIndex = (index + photos.length) % photos.length;
    const card = photos[currentIndex];
    dialogImage.src = card.dataset.galleryImage;
    dialogImage.alt = card.dataset.galleryAlt;
    caption.textContent = `${card.dataset.galleryCaption} — ${currentIndex + 1} / ${photos.length}`;
  };
  cards.forEach((card) => {
    card.addEventListener('click', () => {
      showPhoto(photos.findIndex((photo) => photo.dataset.galleryImage === card.dataset.galleryImage));
      dialog.showModal();
    });
  });
  dialog.querySelector('.gallery-dialog__nav--prev').addEventListener('click', () => showPhoto(currentIndex - 1));
  dialog.querySelector('.gallery-dialog__nav--next').addEventListener('click', () => showPhoto(currentIndex + 1));
  document.addEventListener('keydown', (event) => {
    if (dialog.open && (event.key === 'ArrowLeft' || event.key === 'ArrowRight')) {
      event.preventDefault();
      showPhoto(currentIndex + (event.key === 'ArrowRight' ? 1 : -1));
    }
  });
  dialog.querySelector('.gallery-dialog__close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
}
