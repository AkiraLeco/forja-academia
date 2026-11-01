import SectionTitle from './SectionTitle.jsx';
import Reveal from './Reveal.jsx';
import { estrutura, unsplash } from '../data/content.js';

export default function Structure() {
  return (
    <section id="estrutura" className="section section-alt">
      <div className="container">
        <SectionTitle
          eyebrow="Nossa estrutura"
          title="ESPAÇOS PENSADOS PARA O SEU RESULTADO"
          text="Equipamentos de última geração e ambientes projetados para você treinar com conforto, segurança e foco."
        />
        <div className="grid grid-3">
          {estrutura.map((e, i) => (
            <Reveal key={e.titulo} delay={(i % 3) * 0.08} as="article" className="media-card">
              <div className="media-card-img">
                <img
                  src={unsplash(e.img, 700)}
                  srcSet={`${unsplash(e.img, 450)} 450w, ${unsplash(e.img, 700)} 700w, ${unsplash(e.img, 1000)} 1000w`}
                  sizes="(min-width: 1024px) 360px, (min-width: 700px) 45vw, 92vw"
                  alt={`${e.titulo} da FORJA`}
                  loading="lazy"
                  width="700"
                  height="500"
                />
              </div>
              <div className="media-card-body">
                <h3>{e.titulo}</h3>
                <p>{e.texto}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
