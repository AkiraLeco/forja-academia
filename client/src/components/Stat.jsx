import useCountUp from '../hooks/useCountUp.js';

export default function Stat({ valor, prefixo = '', rotulo }) {
  const [ref, v] = useCountUp(valor);
  return (
    <div className="stat">
      <strong ref={ref}>{prefixo}{v}</strong>
      <span>{rotulo}</span>
    </div>
  );
}
