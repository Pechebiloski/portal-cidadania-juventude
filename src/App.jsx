import {
  ArrowDown,
  ArrowRight,
  BookOpen,
  CalendarDays,
  ChevronDown,
  ExternalLink as ExternalLinkGlyph,
  GraduationCap,
  HeartHandshake,
  HeartPulse,
  Leaf,
  Play,
  ShieldCheck,
  Sprout,
  Users,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { optimizedPoster } from '../assets/optimized/manifest.js';
import AppIcon from './components/AppIcon.jsx';
import Character from './components/Character.jsx';
import Journey from './components/Journey.jsx';
import MapExplorer from './components/MapExplorer.jsx';
import ProposalPage from './components/ProposalPage.jsx';
import Tabs from './components/Tabs.jsx';
import {
  challenges,
  history,
  LEGAL_NOTICE,
  proposalData,
  references,
  rights,
  supportTabs,
} from './data/content.js';

const navigation = [
  ['conhecer', 'Conhecer'],
  ['compreender', 'Compreender'],
  ['questionar', 'Questionar'],
  ['propor', 'Propor'],
  ['assistir', 'Assistir'],
  ['apoio', 'Apoio'],
  ['participar', 'Participar'],
  ['fontes', 'Fontes'],
];

const sectionIcons = {
  conhecer: BookOpen,
  compreender: CalendarDays,
  questionar: ShieldCheck,
  propor: Leaf,
  assistir: Play,
  apoio: HeartPulse,
  participar: Users,
  fontes: GraduationCap,
};

function getProposalFromLocation() {
  const slug = new URLSearchParams(window.location.search).get('proposta');
  if (slug === proposalData.juventude.route) return proposalData.juventude;
  if (slug === proposalData.herdeiros.route) return proposalData.herdeiros;
  return null;
}

function ExternalLink({ href, children, className = '' }) {
  return (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

function Header() {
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
          <aside className="hero-art" aria-label="Personagens que acompanham a trilha">
            <p className="hero-art-title">Suas guias nesta trilha</p>
            <div className="hero-characters">
              <div className="hero-character hero-millena">
                <Character person="milena" alt="Millena" priority />
              </div>
              <div className="hero-character hero-geovana">
                <Character person="geovana" alt="Geovana" priority />
              </div>
              <div className="hero-character hero-maria">
                <Character person="maria" alt="Maria" priority />
              </div>
            </div>
            <blockquote>“Ser cidadão é mais do que ter direitos: é também lutar por eles.”</blockquote>
          </aside>
        </div>
      </header>
    </>
  );
}

function SectionHeading({ label, title, description, id }) {
  return (
    <div className="section-heading">
      {label && <span className="step-kicker">{label}</span>}
      <h2 id={id}>{title}</h2>
      {description && <p>{description}</p>}
    </div>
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

function RightsSection() {
  const tabs = rights.map((right) => ({
    id: right.id,
    label: right.label,
    article: right.article,
    content: (
      <>
        <h3>{right.title}</h3>
        <p>{right.text}</p>
        <p className="everyday-note"><strong>No dia a dia:</strong> {right.everyday}</p>
      </>
    ),
  }));
  return (
    <section className="section-card stage-section" id="conhecer" aria-labelledby="rights-heading">
      <SectionHeading
        label="Etapa 1 · Conhecer"
        title="O que é cidadania?"
        id="rights-heading"
        description="É o exercício de direitos e deveres civis, políticos e sociais. Conheça temas protegidos pela Constituição de 1988."
      />
      <div className="guide-note">
        <Character person="milena" pose="talk" alt="Millena" />
        <p>Pense nisto: de que adianta ter um direito se ninguém sabe que ele existe?</p>
      </div>
      <Tabs label="Direitos fundamentais" tabs={tabs} initialTab="educacao" />
    </section>
  );
}

function HistorySection() {
  return (
    <section className="section-card stage-section" id="compreender" aria-labelledby="history-heading">
      <SectionHeading
        label="Etapa 2 · Compreender"
        title="Como chegamos até aqui?"
        id="history-heading"
        description="Os direitos de hoje foram conquistados com luta e organização social."
      />
      <div className="guide-note">
        <Character person="geovana" pose="talk" alt="Geovana" />
        <p>Nenhum direito caiu do céu. Cada marco foi conquistado por pessoas organizadas.</p>
      </div>
      <ol className="history-list">
        {history.map((item) => (
          <li key={item.id}>
            <details>
              <summary>
                <span className="date-badge">{item.date}</span>
                <strong>{item.title}</strong>
              </summary>
              <p>{item.detail}</p>
            </details>
          </li>
        ))}
      </ol>
    </section>
  );
}

function ChallengeSection() {
  return (
    <section className="section-card stage-section" id="questionar" aria-labelledby="challenge-heading">
      <SectionHeading
        label="Etapa 3 · Questionar"
        title="Os desafios ainda existem"
        id="challenge-heading"
        description="Ter direitos previstos em lei não garante acesso igual na prática."
      />
      <div className="guide-note">
        <Character person="geovana" pose="talk" alt="Geovana" />
        <p>A lei existe, mas o acesso ainda não é igual para todo mundo.</p>
      </div>
      <div className="challenge-grid">
        {challenges.map(([title, text]) => (
          <article className="content-card challenge-card" key={title}>
            <AppIcon icon={ShieldCheck} size="medium" />
            <div><h3>{title}</h3><p>{text}</p></div>
          </article>
        ))}
      </div>
    </section>
  );
}

function ProposalsSection({ onNavigate }) {
  const proposals = [proposalData.juventude, proposalData.herdeiros];
  return (
    <section className="section-card stage-section" id="propor" aria-labelledby="proposal-heading">
      <SectionHeading
        label="Etapa 4 · Propor"
        title="Propostas de lei da juventude"
        id="proposal-heading"
        description="Maria, Millena e Geovana elaboraram duas propostas estudantis ligadas à saúde mental e ao meio ambiente."
      />
      <p className="legal-notice"><strong>{LEGAL_NOTICE}</strong></p>
      <div className="proposal-card-grid">
        {proposals.map((proposal, index) => (
          <a
            className={`proposal-card ${index === 0 ? 'proposal-card-youth' : 'proposal-card-planet'}`}
            href={`?proposta=${proposal.route}`}
            key={proposal.id}
            onClick={(event) => {
              event.preventDefault();
              onNavigate(proposal.route);
            }}
          >
            <span className="proposal-card-icon" aria-hidden="true">
              <AppIcon
                icon={index === 0 ? HeartHandshake : Sprout}
                size="large"
              />
            </span>
            <span className="step-kicker">Proposta de Projeto de Lei nº {proposal.number}</span>
            <strong>{proposal.title.replace('Programa ', '')}</strong>
            <span>{proposal.subtitle}</span>
            <span className="card-link">
              Conhecer proposta <AppIcon icon={ArrowRight} size="small" />
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}

function PresentationSection() {
  return (
    <section className="section-card stage-section" id="assistir" aria-labelledby="video-heading">
      <SectionHeading
        label="Etapa 5 · Assistir"
        title="Apresentação da trilha"
        id="video-heading"
        description="Assista à apresentação em vídeo. Se o arquivo não estiver disponível, use a transcrição abaixo."
      />
      <div className="video-frame">
        <video controls preload="metadata" poster={optimizedPoster}>
          <source src="/video/apresentacao.mp4" type="video/mp4" />
          Seu navegador não suporta vídeo HTML. Leia a transcrição disponível nesta página.
        </video>
      </div>
      <details className="transcript">
        <summary>Transcrição da apresentação</summary>
        <div className="transcript-copy">
          <p>
            A apresentação apresenta cidadania como o exercício de direitos e deveres; explica
            direitos constitucionais, marcos históricos e desafios atuais; e apresenta as propostas
            estudantis Juventude Viva e Herdeiros do Planeta.
          </p>
          <p><strong>Arquivo ausente:</strong> caso o vídeo não apareça ou não seja reproduzido, este material continua disponível por texto nesta página.</p>
        </div>
      </details>
    </section>
  );
}

function SupportSection() {
  const tabs = supportTabs.map((group) => ({
    id: group.id,
    label: group.label,
    content: (
      <div className="support-grid">
        {group.cards.map((card) => (
          <article
            className={`support-card${card.featured ? ' support-card-featured' : ''}`}
            key={card.title}
          >
            <h3>{card.title}</h3>
            {card.number && <strong className="support-number">{card.number}</strong>}
            <p>{card.text}</p>
            <ExternalLink className="button button-secondary" href={card.link}>
              {card.linkText} <AppIcon icon={ExternalLinkGlyph} size="small" />
            </ExternalLink>
            {card.secondaryLink && (
              <ExternalLink className="button button-secondary" href={card.secondaryLink}>
                {card.secondaryLinkText} <AppIcon icon={ExternalLinkGlyph} size="small" />
              </ExternalLink>
            )}
          </article>
        ))}
      </div>
    ),
  }));
  return (
    <section className="section-card stage-section" id="apoio" aria-labelledby="support-heading">
      <SectionHeading
        label="Etapa 6 · Apoio e Oportunidades"
        title="Onde buscar ajuda e novas chances"
        id="support-heading"
        description="Conhecer seus direitos é o primeiro passo. Saiba onde encontrar canais oficiais."
      />
      <div className="guide-note">
        <Character person="maria" pose="talk" alt="Maria" />
        <p>Você não precisa enfrentar tudo sozinho. Existe apoio, e pedir ajuda também é cidadania.</p>
      </div>
      <Tabs label="Categorias de apoio" tabs={tabs} initialTab="saude" />
      <p className="local-support-note">
        Para o Conselho Tutelar e o CRAS, procure o serviço da sua cidade; em Araucária, consulte a prefeitura.
      </p>
    </section>
  );
}

function ParticipationSection() {
  return (
    <section className="section-card stage-section" id="participar" aria-labelledby="participate-heading">
      <SectionHeading
        label="Etapa 7 · Participar"
        title="A cidadania também começa com você"
        id="participate-heading"
        description="Transformar ideias em ação passa por espaços próximos da juventude e da comunidade."
      />
      <div className="guide-note">
        <Character person="maria" alt="Maria" />
        <p>Dá para começar pequeno: um grêmio, um conselho ou uma ação no bairro.</p>
      </div>
      <ul className="participation-list">
        <li><strong>Grêmios estudantis:</strong> debater pautas e representar estudantes.</li>
        <li><strong>Conselhos e espaços de juventude:</strong> acompanhar políticas públicas.</li>
        <li>
          <strong>Câmara Municipal de Araucária:</strong> acompanhar sessões, pautas e canais de
          participação disponíveis no site oficial. Este espaço é apresentado apenas como
          possibilidade de participação.{' '}
          <ExternalLink href="https://www.araucaria.pr.leg.br/">
            Site oficial <AppIcon icon={ExternalLinkGlyph} size="small" />
          </ExternalLink>
        </li>
        <li><strong>Iniciativas comunitárias:</strong> participar de ações sociais e ambientais.</li>
      </ul>
    </section>
  );
}

function SourcesSection() {
  return (
    <section className="section-card stage-section" id="fontes" aria-labelledby="sources-heading">
      <SectionHeading
        label="Etapa 8 · Fontes"
        title="Referências do trabalho"
        id="sources-heading"
      />
      <p className="notice-note">As referências abaixo descrevem legislação e iniciativas existentes. As Propostas nº 18/2026 e nº 19/2026 são trabalhos estudantis e não têm vigência legal.</p>
      {[...new Set(references.map((reference) => reference.category))].map((category) => (
        <details className="source-details" key={category}>
          <summary>{category}</summary>
          <ul className="source-list">
            {references.filter((reference) => reference.category === category).map((reference) => (
              <li key={reference.href}>
                <ExternalLink href={reference.href}>{reference.title}</ExternalLink>
              </li>
            ))}
          </ul>
        </details>
      ))}
      <details className="source-details">
        <summary>Justiça ambiental e responsabilidade intergeracional</summary>
        <div className="transcript-copy">
          <p><strong>JONAS, Hans. <em>O Princípio Responsabilidade</em>.</strong> A obra é citada apenas na justificativa da Proposta nº 19/2026.</p>
        </div>
      </details>
      <details className="source-details">
        <summary>Propostas elaboradas pelo grupo</summary>
        <div className="transcript-copy">
          <p>Propostas nº 18/2026 e nº 19/2026, elaboradas por Maria, Millena e Geovana em Araucária - PR, outubro de 2026.</p>
        </div>
      </details>
    </section>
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

export default function App() {
  const [proposal, setProposal] = useState(getProposalFromLocation);
  const [activeSection, setActiveSection] = useState('trilha');
  const [visitedSections, setVisitedSections] = useState(() => new Set());

  function navigate(route) {
    const url = new URL(window.location.href);
    if (route) url.searchParams.set('proposta', route);
    else url.searchParams.delete('proposta');
    window.history.pushState({}, '', `${url.pathname}${url.search}${url.hash}`);
    setProposal(route ? getProposalFromLocation() : null);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  useEffect(() => {
    function syncRoute() {
      setProposal(getProposalFromLocation());
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
    window.addEventListener('popstate', syncRoute);
    return () => window.removeEventListener('popstate', syncRoute);
  }, []);

  useEffect(() => {
    document.title = proposal
      ? `${proposal.title} | Proposta ${proposal.number}`
      : 'Trilha da Cidadania e Juventude';
  }, [proposal]);

  useEffect(() => {
    if (proposal) return undefined;
    const sections = ['trilha', ...navigation.map(([id]) => id)]
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    if (!('IntersectionObserver' in window)) return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        const journey = document.getElementById('trilha');
        if (
          window.innerWidth >= 1000 &&
          journey &&
          window.scrollY < journey.offsetTop - window.innerHeight * 0.55
        ) {
          setActiveSection('trilha');
          return;
        }
        const readingLine = window.innerHeight * 0.2;
        const visibleSection =
          sections.find((section) => {
            const bounds = section.getBoundingClientRect();
            return bounds.top <= readingLine && bounds.bottom > readingLine;
          }) ?? sections.find((section) => section.getBoundingClientRect().top > readingLine);
        if (!visibleSection) return;

        setActiveSection(visibleSection.id);
        setVisitedSections((current) => {
          if (current.has(visibleSection.id)) return current;
          return new Set(current).add(visibleSection.id);
        });
      },
      { rootMargin: '-15% 0px -70% 0px', threshold: 0 },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [proposal]);

  if (proposal) {
    return <ProposalPage proposal={proposal} onNavigate={navigate} />;
  }

  return (
    <div className="site-shell">
      <Header />
      <MobileNavigation activeSection={activeSection} visitedSections={visitedSections} />
      <nav className="stage-nav" aria-label="Jornada e etapas do portal">
        <a
          className={`stage-nav-journey${visitedSections.has('trilha') ? ' is-visited' : ''}`}
          href="#trilha"
          aria-current={activeSection === 'trilha' ? 'step' : undefined}
        >
          <AppIcon icon={Play} size="small" />
          Jornada gamificada
        </a>
        {navigation.map(([id, label], index) => {
          const Icon = sectionIcons[id];
          const current = activeSection === id;
          return (
            <a
              className={visitedSections.has(id) ? 'is-visited' : undefined}
              href={`#${id}`}
              key={id}
              aria-current={current ? 'step' : undefined}
            >
              <b>{index + 1}</b>
              <AppIcon icon={Icon} size="small" />
              {label}
            </a>
          );
        })}
      </nav>
      <main id="conteudo" className="main-content">
        <Journey onNavigate={navigate} />
        <RightsSection />
        <HistorySection />
        <ChallengeSection />
        <ProposalsSection onNavigate={navigate} />
        <PresentationSection />
        <SupportSection />
        <ParticipationSection />
        <SourcesSection />
      </main>
      <Footer />
    </div>
  );
}
