import { ArrowRight, ExternalLink as ExternalLinkGlyph, HeartHandshake, ShieldCheck, Sprout } from 'lucide-react';
import AppIcon from '../../components/ui/AppIcon.jsx';
import Character from '../../components/ui/Character.jsx';
import HistoryTimeline from '../history/HistoryTimeline.jsx';
import MapExplorer from '../../components/ui/MapExplorer.jsx';
import Tabs from '../../components/ui/Tabs.jsx';
import { challenges, history, LEGAL_NOTICE, references, rights, supportTabs } from '../../data/citizenship/content.js';
import { proposalData } from '../../data/proposals/content.js';
import { mapData } from '../../data/proposals/maps.js';

function ExternalLink({ href, children, className = '' }) {
  return (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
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
      <HistoryTimeline items={history} />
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
        title="Duas propostas estudantis"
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
        label="Etapa 5 · Apoio e Oportunidades"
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
        label="Etapa 6 · Participar"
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
        label="Etapa 7 · Fontes"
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
        <div className="detail-copy">
          <p><strong>JONAS, Hans. <em>O Princípio Responsabilidade</em>.</strong> A obra é citada apenas na justificativa da Proposta nº 19/2026.</p>
        </div>
      </details>
      <details className="source-details">
        <summary>Propostas elaboradas pelo grupo</summary>
        <div className="detail-copy">
          <p>Propostas nº 18/2026 e nº 19/2026, elaboradas por Maria, Millena e Geovana em Araucária - PR, outubro de 2026.</p>
        </div>
      </details>
    </section>
  );
}

export default function PortalContent({ onNavigate }) {
  return (
    <>
      <RightsSection />
      <HistorySection />
      <ChallengeSection />
      <ProposalsSection onNavigate={onNavigate} />
      <SupportSection />
      <ParticipationSection />
      <SourcesSection />
    </>
  );
}
