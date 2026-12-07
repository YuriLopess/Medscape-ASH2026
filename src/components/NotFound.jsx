import Disclosure from './Disclosure.jsx';
import { ArrowRight } from './Icons.jsx';
import { useContent } from '../i18n.jsx';

// Endereço que não existe (404) ou, com variant="dev", conteúdo previsto que ainda aguarda publicação
// ("Conteúdo em desenvolvimento", sem o 404). Os dois oferecem a volta para a Home e para os destaques.
export default function NotFound({ variant }) {
  const { page, ui } = useContent();
  const dev = variant === 'dev';

  return (
    <article className="nf">
      <header className="nf-hero">
        <div className="container nf-hero-inner">
          <div className="nf-hero-text">
            <Disclosure />
            <h1 className="lp-title">{dev ? page.devTitle : page.notFound}</h1>
            <p className="nf-text">{dev ? page.devText : page.notFoundText}</p>
            <div className="nf-actions">
              <a className="btn btn--dark" href="#/">{page.notFoundBack} <ArrowRight /></a>
              <a className="btn btn--outline" href="#destaques">{ui.featuredTitle}</a>
            </div>
          </div>
          {/* Número decorativo, só no desktop e só no 404 */}
          {!dev && <p className="nf-code" aria-hidden="true">404</p>}
        </div>
      </header>
    </article>
  );
}
