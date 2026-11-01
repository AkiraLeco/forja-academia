import { FaArrowRight } from 'react-icons/fa6';
import SectionTitle from './SectionTitle.jsx';
import Reveal from './Reveal.jsx';
import { modalidades, unsplash, whatsappLink } from '../data/content.js';

export default function Modalities() {
  return (
    <section id="modalidades" className="section">
      <div className="container">
        <SectionTitle
          eyebrow="Modalidades"
          title="ESCOLHA O SEU TREINO"
          text="Do básico ao avançado, temos a atividade certa para o seu objetivo e para o seu ritmo."
        />
        <div className="grid grid-3">
          {modalidades.map((m, i) => (
            <Reveal key={m.titulo} delay={(i % 3) * 0.08} as="article" className="modal-card">
              <img
                src={unsplash(m.img, 700)}
                srcSet={`${unsplash(m.img, 450)} 450w, ${unsplash(m.img, 700)} 700w, ${unsplash(m.img, 1000)} 1000w`}
                sizes="(min-width: 1024px) 360px, (min-width: 700px) 45vw, 92vw"
                alt={`Aula de ${m.titulo}`}
                loading="lazy"
                width="700"
                height="860"
              />
              <div className="modal-card-body">
                <h3>{m.titulo}</h3>
                <p>{m.texto}</p>
                <a
                  className="link-arrow"
                  href={whatsappLink(`Olá! Quero conhecer mais sobre a modalidade ${m.titulo}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Conhecer mais <FaArrowRight aria-hidden="true" />
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
