import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FaChevronLeft, FaChevronRight, FaXmark, FaMagnifyingGlassPlus } from 'react-icons/fa6';
import SectionTitle from './SectionTitle.jsx';
import Reveal from './Reveal.jsx';
import { galeria, unsplash } from '../data/content.js';

export default function Gallery() {
  const [active, setActive] = useState(null);
  const lastFocus = useRef(null);
  const closeRef = useRef(null);

  const open = (i, e) => {
    lastFocus.current = e.currentTarget;
    setActive(i);
  };
  const close = useCallback(() => {
    setActive(null);
    lastFocus.current?.focus();
  }, []);
  const step = useCallback(
    (d) => setActive((i) => (i === null ? i : (i + d + galeria.length) % galeria.length)),
    [],
  );

  useEffect(() => {
    if (active === null) return undefined;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [active, close, step]);

  return (
    <section id="galeria" className="section">
      <div className="container">
        <SectionTitle
          eyebrow="Galeria"
          title="DENTRO DA FORJA"
          text="Um olhar sobre o ambiente, os equipamentos e a energia de quem treina com a gente."
        />
        <div className="gallery">
          {galeria.map((g, i) => (
            <Reveal key={g.id} y={16} delay={(i % 4) * 0.05} className={`gallery-item ${g.span || ''}`}>
              <button type="button" onClick={(e) => open(i, e)} aria-label={`Ampliar imagem: ${g.alt}`}>
                <img src={unsplash(g.id, 700)} alt={g.alt} loading="lazy" width="700" height="700" />
                <span className="gallery-zoom"><FaMagnifyingGlassPlus aria-hidden="true" /></span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active !== null && (
          <motion.div
            className="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label="Imagem ampliada"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          >
            <button ref={closeRef} type="button" className="lb-btn lb-close" onClick={close} aria-label="Fechar">
              <FaXmark />
            </button>
            <button
              type="button"
              className="lb-btn lb-prev"
              onClick={(e) => { e.stopPropagation(); step(-1); }}
              aria-label="Imagem anterior"
            >
              <FaChevronLeft />
            </button>
            <motion.figure
              key={active}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
            >
              <img src={unsplash(galeria[active].id, 1600)} alt={galeria[active].alt} />
              <figcaption>{galeria[active].alt} ({active + 1}/{galeria.length})</figcaption>
            </motion.figure>
            <button
              type="button"
              className="lb-btn lb-next"
              onClick={(e) => { e.stopPropagation(); step(1); }}
              aria-label="Próxima imagem"
            >
              <FaChevronRight />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
