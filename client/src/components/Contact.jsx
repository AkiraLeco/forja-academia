import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaLocationDot, FaClock, FaPhone, FaEnvelope, FaInstagram, FaWhatsapp, FaCircleCheck, FaCircleExclamation } from 'react-icons/fa6';
import SectionTitle from './SectionTitle.jsx';
import Reveal from './Reveal.jsx';
import { DEMONSTRACAO, academia, objetivos, whatsappLink } from '../data/content.js';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const vazio = { nome: '', email: '', telefone: '', objetivo: '', mensagem: '' };

function validar(v) {
  const e = {};
  if (v.nome.trim().length < 3) e.nome = 'Informe seu nome completo.';
  if (!EMAIL_RE.test(v.email.trim())) e.email = 'Informe um e-mail válido.';
  const d = v.telefone.replace(/\D/g, '');
  if (d.length < 10 || d.length > 13) e.telefone = 'Informe um telefone com DDD.';
  if (!v.objetivo) e.objetivo = 'Selecione um objetivo.';
  if (v.mensagem.trim().length < 10) e.mensagem = 'Escreva ao menos 10 caracteres.';
  return e;
}

const maskTelefone = (s) => {
  const d = s.replace(/\D/g, '').slice(0, 11);
  if (d.length <= 2) return d;
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
};

function Field({ id, label, error, children }) {
  return (
    <div className={`field${error ? ' has-error' : ''}`}>
      <label htmlFor={id}>{label}</label>
      {children}
      {error && <span id={`${id}-erro`} className="field-error" role="alert">{error}</span>}
    </div>
  );
}

export default function Contact() {
  const [values, setValues] = useState(vazio);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '' });

  const set = (name) => (e) => {
    const value = name === 'telefone' ? maskTelefone(e.target.value) : e.target.value;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  };
  const aria = (name) => ({
    'aria-invalid': errors[name] ? 'true' : undefined,
    'aria-describedby': errors[name] ? `${name}-erro` : undefined,
  });

  async function onSubmit(e) {
    e.preventDefault();
    const found = validar(values);
    setErrors(found);
    if (Object.keys(found).length) {
      document.getElementById(Object.keys(found)[0])?.focus();
      return;
    }
    if (DEMONSTRACAO) {
      setStatus({ type: 'success', message: 'Demonstração: os campos estão certos, mas nada foi enviado. No site de verdade, a mensagem chega à academia.' });
      setValues(vazio);
      return;
    }
    setStatus({ type: 'loading', message: '' });
    try {
      const res = await fetch('/api/contato', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        setStatus({ type: 'success', message: data.mensagem });
        setValues(vazio);
      } else {
        if (data.erros) setErrors(data.erros);
        setStatus({ type: 'error', message: data.mensagem || 'Não foi possível enviar. Tente novamente.' });
      }
    } catch {
      setStatus({ type: 'error', message: 'Sem conexão com o servidor. Tente novamente ou fale pelo WhatsApp.' });
    }
  }

  const loading = status.type === 'loading';

  return (
    <section id="contato" className="section section-alt">
      <div className="container">
        <SectionTitle
          eyebrow="Localização e contato"
          title="VENHA CONHECER A FORJA"
          text="Agende uma visita, tire suas dúvidas e descubra qual plano combina com você."
        />

        <div className="contact-grid">
          <Reveal className="contact-info">
            <ul className="info-list">
              <li>
                <FaLocationDot aria-hidden="true" />
                <div><strong>Endereço</strong><span>{academia.endereco}</span></div>
              </li>
              <li>
                <FaClock aria-hidden="true" />
                <div>
                  <strong>Horários</strong>
                  {academia.horarios.map((h) => (
                    <span key={h.dia}>{h.dia}: {h.hora}</span>
                  ))}
                </div>
              </li>
              <li>
                <FaPhone aria-hidden="true" />
                <div><strong>Telefone</strong><a href={academia.telefoneLink}>{academia.telefone}</a></div>
              </li>
              <li>
                <FaEnvelope aria-hidden="true" />
                <div><strong>E-mail</strong><a href={`mailto:${academia.email}`}>{academia.email}</a></div>
              </li>
              <li>
                <FaInstagram aria-hidden="true" />
                <div>
                  <strong>Instagram</strong>
                  <a href={academia.instagram} target="_blank" rel="noopener noreferrer">{academia.instagramUser}</a>
                </div>
              </li>
            </ul>
            <a
              className="btn btn-whatsapp"
              href={whatsappLink('Olá! Gostaria de agendar uma visita na FORJA.')}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaWhatsapp aria-hidden="true" /> CHAMAR NO WHATSAPP
            </a>
            <div className="map">
              <iframe
                title="Mapa com a localização da FORJA Academia"
                src={academia.mapaUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
            <p className="demo-note">Endereço e contatos fictícios, para demonstração.</p>
          </Reveal>

          <Reveal delay={0.12}>
            <form className="form" onSubmit={onSubmit} noValidate>
              <h3>Fale com a gente</h3>

              <Field id="nome" label="Nome" error={errors.nome}>
                <input id="nome" name="nome" type="text" autoComplete="name" value={values.nome} onChange={set('nome')} disabled={loading} {...aria('nome')} />
              </Field>
              <div className="form-row">
                <Field id="email" label="E-mail" error={errors.email}>
                  <input id="email" name="email" type="email" autoComplete="email" value={values.email} onChange={set('email')} disabled={loading} {...aria('email')} />
                </Field>
                <Field id="telefone" label="Telefone" error={errors.telefone}>
                  <input id="telefone" name="telefone" type="tel" autoComplete="tel" placeholder="(11) 99999-9999" value={values.telefone} onChange={set('telefone')} disabled={loading} {...aria('telefone')} />
                </Field>
              </div>
              <Field id="objetivo" label="Objetivo de treinamento" error={errors.objetivo}>
                <select id="objetivo" name="objetivo" value={values.objetivo} onChange={set('objetivo')} disabled={loading} {...aria('objetivo')}>
                  <option value="">Selecione…</option>
                  {objetivos.map((o) => <option key={o} value={o}>{o}</option>)}
                </select>
              </Field>
              <Field id="mensagem" label="Mensagem" error={errors.mensagem}>
                <textarea id="mensagem" name="mensagem" rows="4" maxLength={1000} value={values.mensagem} onChange={set('mensagem')} disabled={loading} {...aria('mensagem')} />
              </Field>

              <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
                {loading ? 'ENVIANDO…' : 'ENVIAR MENSAGEM'}
              </button>

              <div className="form-status" aria-live="polite">
                {status.type === 'success' && (
                  <p className="status ok"><FaCircleCheck aria-hidden="true" /> {status.message}</p>
                )}
                {status.type === 'error' && (
                  <p className="status err"><FaCircleExclamation aria-hidden="true" /> {status.message}</p>
                )}
              </div>
              <p className="form-legal">
                Ao enviar, você concorda com nossa <Link to="/privacidade">política de privacidade</Link>.
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
