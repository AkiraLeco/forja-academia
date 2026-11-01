import Reveal from './Reveal.jsx';

export default function SectionTitle({ eyebrow, title, text, center = false }) {
  return (
    <Reveal className={`section-title${center ? ' center' : ''}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </Reveal>
  );
}
