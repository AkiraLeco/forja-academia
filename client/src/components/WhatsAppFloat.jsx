import { FaWhatsapp } from 'react-icons/fa6';
import { whatsappLink } from '../data/content.js';

export default function WhatsAppFloat() {
  return (
    <a
      className="wa-float"
      href={whatsappLink('Olá! Vim pelo site e gostaria de mais informações.')}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar com a FORJA pelo WhatsApp"
    >
      <FaWhatsapp aria-hidden="true" />
    </a>
  );
}
