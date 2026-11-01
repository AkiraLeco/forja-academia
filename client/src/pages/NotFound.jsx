import { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function NotFound() {
  useEffect(() => {
    document.title = 'Página não encontrada | FORJA Academia';
  }, []);

  return (
    <section className="section page-top">
      <div className="container prose not-found">
        <span className="eyebrow">Erro 404</span>
        <h1>PÁGINA NÃO ENCONTRADA</h1>
        <p>O endereço que você acessou não existe ou foi movido.</p>
        <Link to="/" className="btn btn-primary">VOLTAR AO INÍCIO</Link>
      </div>
    </section>
  );
}
