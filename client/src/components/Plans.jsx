import { FaCheck } from 'react-icons/fa6';
import SectionTitle from './SectionTitle.jsx';
import Reveal from './Reveal.jsx';
import { planos, whatsappLink } from '../data/content.js';

const brl = (v) => v.toLocaleString('pt-BR', { minimumFractionDigits: 0 });

export default function Plans() {
  return (
    <section id="planos" className="section section-alt">
      <div className="container">
        <SectionTitle
          center
          eyebrow="Planos e matrículas"
          title="O PLANO CERTO PARA A SUA JORNADA"
          text="Sem fidelidade abusiva e sem letras miúdas. Escolha, comece e evolua."
        />
        <div className="plans-grid">
          {planos.map((p, i) => (
            <Reveal
              key={p.nome}
              delay={i * 0.1}
              as="article"
              className={`plan${p.destaque ? ' is-featured' : ''}`}
            >
              {p.destaque && <span className="plan-badge">RECOMENDADO</span>}
              <h3>{p.nome}</h3>
              <p className="plan-desc">{p.descricao}</p>
              <p className="plan-price">
                <small>R$</small> <strong>{brl(p.preco)}</strong> <small>/mês*</small>
              </p>
              <ul>
                {p.beneficios.map((b) => (
                  <li key={b}><FaCheck aria-hidden="true" /> {b}</li>
                ))}
              </ul>
              <a
                href={whatsappLink(`Olá! Quero saber mais sobre o plano ${p.nome}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className={`btn ${p.destaque ? 'btn-primary' : 'btn-outline'} btn-block`}
              >
                QUERO ESSE PLANO
              </a>
            </Reveal>
          ))}
        </div>
        <p className="demo-note center">*Valores fictícios, apenas demonstrativos, editáveis em <code>src/data/content.js</code>.</p>
      </div>
    </section>
  );
}
