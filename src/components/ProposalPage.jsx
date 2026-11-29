import {
  ArrowLeft,
  ArrowRight,
  Check,
  Leaf,
  LockKeyhole,
  Sprout,
} from 'lucide-react';
import AppIcon from './AppIcon.jsx';
import Character from './Character.jsx';
import MapExplorer from './MapExplorer.jsx';
import Tabs from './Tabs.jsx';
import { LEGAL_NOTICE, mapData, proposalData } from '../data/content.js';

function ProposalText({ proposal }) {
  return (
    <Tabs
      label={`Texto da proposta ${proposal.number}`}
      initialTab="resumo"
      tabs={[
        {
          id: 'resumo',
          label: 'Resumo',
          content: (
            <div className="legal-copy">
              <p><strong>Resumo:</strong> {proposal.summary}</p>
            </div>
          ),
        },
        {
          id: 'artigos',
          label: 'Artigos',
          content: (
            <div className="legal-copy">
              <p><strong>Ementa:</strong> {proposal.ementa}</p>
              {proposal.articles.map((article) => (
                <article className="legal-article" key={article.heading}>
                  <p>{article.heading}</p>
                  {article.items && (
                    <ol className="legal-incisos">
                      {article.items.map((item) => <li key={item}>{item}</li>)}
                    </ol>
                  )}
                </article>
              ))}
            </div>
          ),
        },
        {
          id: 'justificativa',
          label: 'Justificativa',
          content: (
            <div className="legal-copy">
              <h3>Justificativa</h3>
              {proposal.justification.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          ),
        },
      ]}
    />
  );
}

function IndicatorCards({ items }) {
  return (
    <div className="indicator-grid">
      {items.map((item) => (
        <article className="content-card" key={item}>
          <CheckIndicator />
          <strong>{item}</strong>
        </article>
      ))}
    </div>
  );
}

function CheckIndicator() {
  return <span className="indicator-mark"><AppIcon icon={Check} size="small" /></span>;
}

function ProposalNavigation({ current, onNavigate }) {
  const other = current === 'juventude' ? proposalData.herdeiros : proposalData.juventude;
  return (
    <div className="related-proposal">
      <div>
        <span className="step-kicker">Continue conhecendo</span>
        <h3>{other.title}</h3>
        <p>Proposta de Projeto de Lei nº {other.number}</p>
      </div>
      <button className="button button-primary" type="button" onClick={() => onNavigate(other.route)}>
        Abrir proposta <AppIcon icon={ArrowRight} size="small" />
      </button>
    </div>
  );
}

export default function ProposalPage({ proposal, onNavigate }) {
  const isYouth = proposal.id === 'juventude';
  const mapTitle = isYouth ? 'Rede de Cuidado' : 'Escola Verde';
  const mapDescription = isYouth
    ? 'Escolha um ponto da rede para conhecer uma ação prevista no Art. 3º da proposta.'
    : 'Escolha uma zona da escola para conhecer uma ação prevista no Art. 3º da proposta.';

  return (
    <main className={`proposal-page ${isYouth ? 'theme-youth' : 'theme-planet'}`}>
      <nav className="proposal-nav" aria-label="Navegação da proposta">
        <button className="button button-subtle" type="button" onClick={() => onNavigate('')}>
          <AppIcon icon={ArrowLeft} size="small" /> Voltar à trilha
        </button>
        <a href="#mapa-proposta">{mapTitle}</a>
        <a href="#texto-legal">Resumo e texto legal</a>
      </nav>

      <header className="proposal-hero" id="topo">
        <div className="proposal-hero-copy">
          <span className="proposal-number">Proposta de Projeto de Lei nº {proposal.number}</span>
          <h1>{proposal.title}</h1>
          <p className="proposal-subtitle">{proposal.subtitle}</p>
          <p className="legal-notice"><strong>{LEGAL_NOTICE}</strong></p>
        </div>
        <div className="proposal-guides" aria-label="Guias da proposta">
          <Character person={isYouth ? 'milena' : 'geovana'} pose="talk" alt={isYouth ? 'Millena' : 'Geovana'} />
          <Character person="maria" pose="talk" alt="Maria" />
        </div>
      </header>

      <section className="section-card proposal-map-section" id="mapa-proposta">
        <div className="section-heading">
          <span className="step-kicker">Mapa interativo</span>
          <h2>{isYouth ? 'Mapa da Rede de Cuidado' : 'Escola Verde'}</h2>
          <p>{mapDescription}</p>
        </div>
        <MapExplorer
          title={mapTitle}
          description={mapDescription}
          items={isYouth ? mapData.rede : mapData.escola}
        />
      </section>

      {isYouth ? (
        <>
          <section className="section-card">
            <div className="section-heading">
              <span className="step-kicker">Caminho ilustrativo</span>
              <h2>Linha do tempo do acolhimento</h2>
              <p className="notice-note">Caminho ilustrativo (a proposta não define uma ordem).</p>
            </div>
            <ol className="illustrative-path">
              <li><span>Identificar</span><p>Ações periódicas nas escolas e unidades de saúde, com respeito à privacidade.</p></li>
              <li><span>Orientar</span><p>Professores, profissionais de saúde e assistentes sociais reconhecem sinais e encaminham.</p></li>
              <li><span>Encaminhar</span><p>As escolas e unidades de saúde podem acolher e orientar o encaminhamento a profissionais especializados.</p></li>
              <li><span>Acompanhar</span><p>Relatórios anuais podem registrar atendimento, espera, encaminhamentos, capacitação e satisfação.</p></li>
            </ol>
          </section>
          <section className="support-highlight" aria-labelledby="privacy-title">
            <div className="highlight-icon"><AppIcon icon={LockKeyhole} size="large" /></div>
            <div>
              <h2 id="privacy-title">Aviso de sigilo — Art. 5º</h2>
              <p>O atendimento deverá respeitar a dignidade, a privacidade e o sigilo das informações pessoais dos jovens, conforme a legislação vigente.</p>
            </div>
          </section>
          <section className="support-highlight cvv-highlight" aria-labelledby="cvv-title">
            <div className="highlight-character"><Character person="maria" pose="talk" alt="Maria" /></div>
            <div>
              <span className="step-kicker">Apoio emocional</span>
              <h2 id="cvv-title">CVV <span className="highlight-number">188</span></h2>
              <p>Apoio emocional gratuito e sigiloso, disponível 24 horas por dia.</p>
              <a className="button button-primary" href="https://www.cvv.org.br/" target="_blank" rel="noopener noreferrer">
                Site oficial do CVV
              </a>
            </div>
          </section>
          <section className="section-card">
            <div className="section-heading">
              <span className="step-kicker">Acompanhamento</span>
              <h2>Indicadores do Art. 7º</h2>
            </div>
            <IndicatorCards
              items={[
                'Quantidade de jovens atendidos',
                'Tempo de espera para atendimento especializado',
                'Número de encaminhamentos realizados',
                'Quantidade de profissionais capacitados',
                'Avaliação da satisfação dos jovens e de suas famílias',
              ]}
            />
          </section>
        </>
      ) : (
        <>
          <section className="section-card">
            <div className="section-heading">
              <span className="step-kicker">Hoje e futuro</span>
              <h2>Hoje → Futuro</h2>
            </div>
            <ol className="illustrative-path">
              <li><span>Hoje</span><p>As escolhas presentes afetam a qualidade do ar, da água, dos espaços verdes e da vida comunitária.</p></li>
              <li><span>Responsabilidade</span><p>Hans Jonas apresenta o Princípio da Responsabilidade: nossas escolhas devem garantir a integridade da vida humana no futuro.</p></li>
              <li><span>Futuro</span><p>O objetivo é proteger as gerações presentes e futuras, sem comprometer a sobrevivência com escolhas do presente.</p></li>
            </ol>
          </section>
          <section className="section-card">
            <div className="section-heading">
              <span className="step-kicker">Direito e proposta</span>
              <h2>Constituição × proposta</h2>
            </div>
            <div className="comparison-grid">
              <article className="content-card">
                <h3><AppIcon icon={Leaf} size="medium" /> A Constituição já garante — Art. 225</h3>
                <p>Todos têm direito a um meio ambiente ecologicamente equilibrado, bem de uso comum do povo e essencial à qualidade de vida.</p>
              </article>
              <article className="content-card">
                <h3><AppIcon icon={Sprout} size="medium" /> Nossa proposta sugere</h3>
                <p>Ações educativas e estruturais para aproximar esse direito da rotina de crianças e adolescentes nas escolas públicas.</p>
              </article>
            </div>
          </section>
          <section className="section-card">
            <div className="section-heading">
              <span className="step-kicker">Uma ideia em linguagem simples</span>
              <h2>Hans Jonas em linguagem simples</h2>
            </div>
            <p className="reading-copy">Hans Jonas afirmou que as escolhas do presente devem preservar a possibilidade de vida humana no futuro. Em termos simples: não devemos decidir hoje como quem destrói recursos ou oportunidades que outras pessoas também precisarão.</p>
          </section>
          <section className="section-card">
            <div className="section-heading">
              <span className="step-kicker">Acompanhamento</span>
              <h2>Indicadores do Art. 7º</h2>
            </div>
            <IndicatorCards
              items={[
                'Quantidade de crianças e adolescentes atendidos pelas ações',
                'Quantidade de áreas verdes criadas ou recuperadas nas escolas',
                'Número de professores capacitados em educação ambiental',
                'Número de projetos de sustentabilidade implementados',
                'Avaliação da satisfação dos alunos e do engajamento das famílias',
              ]}
            />
          </section>
        </>
      )}

      <section className="section-card legal-section" id="texto-legal">
        <div className="section-heading">
          <span className="step-kicker">Texto integral</span>
          <h2>Resumo e texto legal</h2>
          <p>Proposta elaborada por estudantes. Não é lei em vigor.</p>
        </div>
        <ProposalText proposal={proposal} />
      </section>

      <ProposalNavigation current={proposal.id} onNavigate={onNavigate} />
      <footer className="app-footer">
        <p><strong>Proposta Estudantil nº {proposal.number}</strong></p>
        <p>Não é lei em vigor.</p>
        <a href="#topo">Voltar ao topo</a>
      </footer>
    </main>
  );
}
