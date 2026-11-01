import SectionTitle from './SectionTitle.jsx';
import Reveal from './Reveal.jsx';
import { equipe, unsplash } from '../data/content.js';

export default function Team() {
  return (
    <section id="equipe" className="section">
      <div className="container">
        <SectionTitle
          eyebrow="Nossa equipe"
          title="QUEM VAI TREINAR COM VOCÊ"
          text="Profissionais qualificados, atualizados e comprometidos com a sua evolução."
        />
        <div className="grid grid-4">
          {equipe.map((p, i) => (
            <Reveal key={p.nome} delay={i * 0.08} as="article" className="team-card">
              <div className="team-photo">
                <img
                  src={unsplash(p.img, 500)}
                  alt={`Foto ilustrativa de ${p.nome}`}
                  loading="lazy"
                  width="500"
                  height="620"
                />
              </div>
              <h3>{p.nome}</h3>
              <span className="team-role">{p.cargo}</span>
              <p>{p.texto}</p>
            </Reveal>
          ))}
        </div>
        <p className="demo-note">Fotos e nomes ilustrativos, para fins de demonstração.</p>
      </div>
    </section>
  );
}
