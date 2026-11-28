import { buildWhatsAppUrl } from '../data/restaurantConfig';
import { WhatsAppIcon } from './Icons';

export function WhatsAppFloat() {
  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      className="wa-float"
      aria-label="Falar com o Restaurante Madurodam pelo WhatsApp"
    >
      <WhatsAppIcon />
      <span className="wa-float__label">WhatsApp</span>
    </a>
  );
}
