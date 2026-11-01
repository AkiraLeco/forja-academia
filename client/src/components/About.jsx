import { FaCheck } from 'react-icons/fa6';
import Reveal from './Reveal.jsx';
import Stat from './Stat.jsx';
import { estatisticas, sobreImage } from '../data/content.js';

const pilares = [
  'Acompanhamento profissional em todos os treinos',
  'Planejamento focado em saúde e evolução real',
  'Ambiente acolhedor para todos os níveis',
];

export default function About() {
  return (
    <section id="sobre" className="section">
      <div className="container about-grid">
        <Reveal className="about-text">
          <span className="eyebrow">Sobre a FORJA</span>
          <h2>NOSSA MISSÃO É TRANSFORMAR VIDAS.</h2>
          <p>
            A FORJA nasceu da convicção de que treinar vai muito além de estética: é construir disciplina, saúde e confiança para a vida toda. Há mais de uma década, unimos estrutura de alto nível e atendimento próximo para que cada aluno evolua com segurança.
          </p>
          <p>
            Aqui, cada treino tem propósito. Nossos profissionais acompanham sua rotina, ajustam sua execução e celebram cada conquista, do primeiro dia até a sua melhor versão.
          </p>
          <ul className="check-list">
            {pilares.map((p) => (
              <li key={p}><FaCheck aria-hidden="true" /> {p}</li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.15} className="about-media">
          <img
            src={sobreImage}
            alt="Área de treino da FORJA com racks e equipamentos de musculação"
            loading="lazy"
            width="1000"
            height="1100"
          />
          <span className="about-badge">Desde 2013</span>
        </Reveal>
      </div>

      <div className="container">
        <Reveal className="stats-grid">
          {estatisticas.map((s) => (
            <Stat key={s.rotulo} {...s} />
          ))}
        </Reveal>
        <p className="demo-note">*Indicadores demonstrativos, editáveis em <code>src/data/content.js</code>.</p>
      </div>
    </section>
  );
}
