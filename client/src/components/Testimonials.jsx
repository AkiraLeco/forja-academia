import { useEffect, useState } from 'react';
import { FaChevronLeft, FaChevronRight, FaStar, FaQuoteLeft } from 'react-icons/fa6';
import SectionTitle from './SectionTitle.jsx';
import usePerView from '../hooks/usePerView.js';
import { depoimentos } from '../data/content.js';

export default function Testimonials() {
  const perView = usePerView();
  const max = depoimentos.length - perView;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const current = Math.min(index, max);

  const go = (i) => setIndex(Math.max(0, Math.min(i, max)));
  const next = () => setIndex(current >= max ? 0 : current + 1);
  const prev = () => setIndex(current <= 0 ? max : current - 1);

  useEffect(() => {
    if (paused) return undefined;
    const t = setInterval(() => setIndex((i) => (Math.min(i, max) >= max ? 0 : Math.min(i, max) + 1)), 6000);
    return () => clearInterval(t);
  }, [paused, max]);

  return (
    <section id="depoimentos" className="section section-alt">
      <div className="container">
        <SectionTitle
          eyebrow="Depoimentos"
          title="O QUE DIZEM NOSSOS ALUNOS"
          text="Exemplos ilustrativos de como a experiência na FORJA pode ser."
        />

        <div
          className="carousel"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          role="region"
          aria-roledescription="carrossel"
          aria-label="Depoimentos de alunos"
        >
          <div className="carousel-viewport">
            <div
              className="carousel-track"
              style={{ transform: `translateX(-${current * (100 / perView)}%)` }}
              aria-live={paused ? 'polite' : 'off'}
            >
              {depoimentos.map((d, i) => (
                <div
                  key={d.nome}
                  className="carousel-slide"
                  style={{ flexBasis: `${100 / perView}%` }}
                  aria-hidden={i < current || i >= current + perView}
                >
                  <figure className="testimonial">
                    <FaQuoteLeft className="quote-icon" aria-hidden="true" />
                    <div className="stars" role="img" aria-label={`${d.nota} de 5 estrelas`}>
                      {[1, 2, 3, 4, 5].map((n) => (
                        <FaStar key={n} className={n <= d.nota ? 'on' : ''} aria-hidden="true" />
                      ))}
                    </div>
                    <blockquote>{d.texto}</blockquote>
                    <figcaption>
                      <span className="avatar" aria-hidden="true">{d.nome.split(' ').pop()[0]}</span>
                      <span>
                        <strong>{d.nome}</strong>
                        <small>{d.plano}</small>
                      </span>
                    </figcaption>
                  </figure>
                </div>
              ))}
            </div>
          </div>

          <div className="carousel-controls">
            <button type="button" onClick={prev} aria-label="Depoimento anterior"><FaChevronLeft /></button>
            <div className="dots">
              {Array.from({ length: max + 1 }).map((_, i) => (
                <button
                  key={i}
                  type="button"
                  className={i === current ? 'is-active' : ''}
                  onClick={() => go(i)}
                  aria-label={`Ir para o grupo ${i + 1}`}
                  aria-current={i === current}
                />
              ))}
            </div>
            <button type="button" onClick={next} aria-label="Próximo depoimento"><FaChevronRight /></button>
          </div>
        </div>

        <p className="demo-note center">
          Depoimentos demonstrativos, escritos para ilustrar o layout. Não são avaliações reais de clientes.
        </p>
      </div>
    </section>
  );
}
