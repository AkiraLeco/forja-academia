import { motion, useReducedMotion } from 'framer-motion';
import { FaDumbbell, FaUserCheck, FaUsers } from 'react-icons/fa6';
import { heroImage } from '../data/content.js';

const container = { hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } } };
const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

export default function Hero() {
  const reduce = useReducedMotion();
  return (
    <section id="inicio" className="hero">
      <img
        className="hero-bg"
        src={heroImage}
        alt=""
        fetchpriority="high"
        width="1920"
        height="1280"
      />
      <div className="hero-overlay" />
      <motion.div
        className="container hero-content"
        variants={container}
        initial={reduce ? 'show' : 'hidden'}
        animate="show"
      >
        <motion.span variants={item} className="eyebrow">Academia • Treino • Resultado</motion.span>
        <motion.h1 variants={item}>
          SUPERE SEUS LIMITES.
          <br />
          <span className="accent">CONSTRUA SUA MELHOR VERSÃO.</span>
        </motion.h1>
        <motion.p variants={item} className="hero-sub">
          Mais do que uma academia, um ambiente criado para transformar seus objetivos em resultados.
        </motion.p>
        <motion.div variants={item} className="hero-actions">
          <a href="#estrutura" className="btn btn-outline">CONHEÇA NOSSA ACADEMIA</a>
          <a href="#planos" className="btn btn-primary">COMECE AGORA</a>
        </motion.div>

        <motion.ul variants={item} className="hero-stats" aria-label="Indicadores da academia">
          <li>
            <FaUsers aria-hidden="true" />
            <div><strong>+1000</strong><span>alunos*</span></div>
          </li>
          <li>
            <FaDumbbell aria-hidden="true" />
            <div><strong>Equipamentos</strong><span>profissionais</span></div>
          </li>
          <li>
            <FaUserCheck aria-hidden="true" />
            <div><strong>Profissionais</strong><span>qualificados</span></div>
          </li>
        </motion.ul>
        <motion.p variants={item} className="hero-note">*Conteúdo demonstrativo.</motion.p>
      </motion.div>
    </section>
  );
}
