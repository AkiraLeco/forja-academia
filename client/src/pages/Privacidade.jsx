import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { academia } from '../data/content.js';

export default function Privacidade() {
  useEffect(() => {
    document.title = 'Política de privacidade | FORJA Academia';
  }, []);

  return (
    <section className="section page-top">
      <div className="container prose">
        <span className="eyebrow">Legal</span>
        <h1>POLÍTICA DE PRIVACIDADE</h1>
        <p className="demo-note">
          Texto-modelo para fins de demonstração. Antes de publicar, revise com um profissional jurídico para adequação à LGPD (Lei nº 13.709/2018).
        </p>

        <h2>1. Dados que coletamos</h2>
        <p>
          Ao preencher o formulário de contato, coletamos nome, e-mail, telefone, objetivo de treinamento e a mensagem enviada. Não coletamos dados de pagamento neste site.
        </p>

        <h2>2. Como usamos seus dados</h2>
        <p>
          Utilizamos essas informações exclusivamente para responder à sua solicitação, apresentar nossos planos e agendar visitas. Não vendemos nem compartilhamos seus dados com terceiros para fins de marketing.
        </p>

        <h2>3. Armazenamento e segurança</h2>
        <p>
          Os dados são tratados em ambiente protegido e mantidos apenas pelo tempo necessário ao atendimento ou ao cumprimento de obrigações legais.
        </p>

        <h2>4. Seus direitos</h2>
        <p>
          Você pode solicitar acesso, correção ou exclusão dos seus dados a qualquer momento pelo e-mail <a href={`mailto:${academia.email}`}>{academia.email}</a>.
        </p>

        <h2>5. Serviços de terceiros</h2>
        <p>
          Este site incorpora o Google Maps, fontes do Google Fonts e imagens do Unsplash, que podem registrar dados técnicos de acesso conforme suas próprias políticas.
        </p>

        <Link to="/" className="btn btn-outline">VOLTAR AO INÍCIO</Link>
      </div>
    </section>
  );
}
