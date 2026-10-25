import { bookingUrl } from './config.js';
const target = document.querySelector('#booking-action');
if (target && bookingUrl) {
  try {
    const url = new URL(bookingUrl);
    if (url.protocol === 'https:' && (url.hostname === 'smoobu.com' || url.hostname.endsWith('.smoobu.com'))) {
      const link = document.createElement('a');
      link.href = url.href;
      link.className = 'button';
      link.textContent = 'Consulter les disponibilités ↗';
      target.append(link);
      document.querySelector('#booking-status').textContent = 'Consultez les disponibilités et réservez sur Smoobu.';
    }
  } catch { /* Conserver le message d’attente si la configuration est invalide. */ }
}
