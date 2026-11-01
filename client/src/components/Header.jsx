import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Logo from './Logo.jsx';
import { navLinks } from '../data/content.js';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={`header${scrolled || open ? ' is-solid' : ''}`}>
      <div className="container header-inner">
        <Link to="/" aria-label="FORJA Academia – página inicial" onClick={close}>
          <Logo />
        </Link>

        <nav className="nav-desktop" aria-label="Principal">
          {navLinks.map((l) => (
            <a key={l.id} href={`/#${l.id}`}>{l.label}</a>
          ))}
        </nav>

        <a href="/#planos" className="btn btn-primary btn-sm header-cta">SEJA ALUNO</a>

        <button
          type="button"
          className={`burger${open ? ' is-open' : ''}`}
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={open}
          aria-controls="menu-mobile"
          onClick={() => setOpen((o) => !o)}
        >
          <span /><span /><span />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="menu-mobile"
            className="nav-mobile"
            aria-label="Menu mobile"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
          >
            {navLinks.map((l, i) => (
              <motion.a
                key={l.id}
                href={`/#${l.id}`}
                onClick={close}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.05 * i + 0.1 }}
              >
                {l.label}
              </motion.a>
            ))}
            <a href="/#planos" className="btn btn-primary" onClick={close}>SEJA ALUNO</a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
