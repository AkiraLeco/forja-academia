import { Link } from 'react-router-dom';
import { FaInstagram, FaWhatsapp, FaYoutube } from 'react-icons/fa6';
import Logo from './Logo.jsx';
import { academia, navLinks, whatsappLink } from '../data/content.js';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Logo />
          <p className="footer-desc">
            Um ambiente criado para transformar objetivos em resultados, com estrutura de alto nível e acompanhamento profissional.
          </p>
          <div className="socials">
            <a href={academia.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram da FORJA">
              <FaInstagram />
            </a>
            <a href={whatsappLink('Olá! Gostaria de conhecer a FORJA Academia.')} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp da FORJA">
              <FaWhatsapp />
            </a>
            <a href={academia.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube da FORJA">
              <FaYoutube />
            </a>
          </div>
        </div>

        <nav aria-label="Rodapé">
          <h3>Navegação</h3>
          <ul>
            {navLinks.map((l) => (
              <li key={l.id}><a href={`/#${l.id}`}>{l.label}</a></li>
            ))}
          </ul>
        </nav>

        <div>
          <h3>Contato</h3>
          <ul>
            <li>{academia.endereco}</li>
            <li><a href={academia.telefoneLink}>{academia.telefone}</a></li>
            <li><a href={`mailto:${academia.email}`}>{academia.email}</a></li>
            <li><a href={academia.instagram} target="_blank" rel="noopener noreferrer">{academia.instagramUser}</a></li>
          </ul>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>© {new Date().getFullYear()} FORJA Academia. Academia fictícia: nomes, preços e contatos são inventados.</p>
        <p>Site criado por <a className="autor" href="https://leandroakira.netlify.app">Leandro Akira</a></p>
        <Link to="/privacidade">Política de privacidade</Link>
      </div>
    </footer>
  );
}
