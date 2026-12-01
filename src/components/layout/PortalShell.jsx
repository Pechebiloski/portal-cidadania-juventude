import { ArrowDown, BookOpen, CalendarDays, ChevronDown, GraduationCap, HeartPulse, Leaf, Play, ShieldCheck, Users } from 'lucide-react';
import AppIcon from '../ui/AppIcon.jsx';
import { optimizedImages } from '../../../assets/optimized/manifest.js';
import homeCoverOriginal from '../../../assets/fundos/fundo-home-primeira-tela.jpg';

const navigation = [
  ['conhecer', 'Conhecer'],
  ['compreender', 'Compreender'],
  ['questionar', 'Questionar'],
  ['propor', 'Propor'],
  ['apoio', 'Apoio'],
  ['participar', 'Participar'],
  ['fontes', 'Fontes'],
];

const sectionIcons = {
  conhecer: BookOpen,
  compreender: CalendarDays,
  questionar: ShieldCheck,
  propor: Leaf,
  apoio: HeartPulse,
  participar: Users,
  fontes: GraduationCap,
};

function Header() {
  const cover = optimizedImages['fundos/fundo-home-primeira-tela.jpg'];
  const coverSrcSet = (variants) => variants.map(({ src, width }) => `${src} ${width}w`).join(', ');

  return (
    <>
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <header className="hero" id="topo">
        <div className="hero-inner">
          <div className="hero-copy">
            <span className="eyebrow">Projeto escolar · Araucária - PR</span>
            <h1>Cidadania começa quando conhecemos nossos direitos.</h1>
            <p>
              Uma trilha aberta para conhecer direitos, compreender a história da participação
              política e transformar ideias em propostas responsáveis.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#trilha">
                Começar a trilha <AppIcon icon={ArrowDown} size="small" />
              </a>
              <a className="text-link" href="#propor">Ir para as propostas</a>
            </div>
          </div>
          <figure className="hero-cover-art">
            <picture>
              <source type="image/avif" srcSet={coverSrcSet(cover.avif)} sizes="(max-width: 599px) calc(100vw - 1.25rem), (max-width: 999px) 90vw, 42vw" />
              <source type="image/webp" srcSet={coverSrcSet(cover.webp)} sizes="(max-width: 599px) calc(100vw - 1.25rem), (max-width: 999px) 90vw, 42vw" />
              <img
                src={homeCoverOriginal}
                alt="Ilustração de estudantes reunidos em uma página de caderno, com desenhos e materiais escolares."
                width="4096"
                height="2286"
                fetchPriority="high"
                loading="eager"
                decoding="async"
              />
            </picture>
          </figure>
        </div>
      </header>
    </>
  );
}

function MobileNavigation({ activeSection, visitedSections }) {
  const activeEntry = navigation.find(([id]) => id === activeSection);
  const activeLabel = activeEntry?.[1] ?? 'Jornada gamificada';
  const ActiveIcon = sectionIcons[activeSection] ?? Play;

  function closeMenu(event) {
    event.currentTarget.closest('details')?.removeAttribute('open');
  }

  return (
    <details className="mobile-navigation">
      <summary>
        <span className="mobile-navigation-label">Agora</span>
        <span className="mobile-navigation-current">
          <AppIcon icon={ActiveIcon} size="small" />
          {activeLabel}
        </span>
        <AppIcon className="mobile-navigation-chevron" icon={ChevronDown} size="small" />
      </summary>
      <nav aria-label="Acesso rápido às etapas">
        <a
          className={activeSection === 'trilha' ? 'is-current' : visitedSections.has('trilha') ? 'is-visited' : ''}
          href="#trilha"
          aria-current={activeSection === 'trilha' ? 'step' : undefined}
          onClick={closeMenu}
        >
          <b>•</b><AppIcon icon={Play} size="small" />Jornada gamificada
        </a>
        {navigation.map(([id, label], index) => {
          const Icon = sectionIcons[id];
          const current = activeSection === id;
          return (
            <a
              className={current ? 'is-current' : visitedSections.has(id) ? 'is-visited' : ''}
              href={`#${id}`}
              key={id}
              aria-current={current ? 'step' : undefined}
              onClick={closeMenu}
            >
              <b>{index + 1}</b><AppIcon icon={Icon} size="small" />{label}
            </a>
          );
        })}
      </nav>
    </details>
  );
}

function Footer() {
  return (
    <footer className="app-footer">
      <div>
        <p><strong>Trilha da Cidadania e Juventude</strong></p>
        <p>Maria, Millena e Geovana · Araucária - PR · outubro de 2026</p>
        <p>Projeto informativo. As propostas não são leis em vigor.</p>
      </div>
      <a href="#topo">Voltar ao topo</a>
    </footer>
  );
}

export { navigation, sectionIcons, Header, MobileNavigation, Footer };
