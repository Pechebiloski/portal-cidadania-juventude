import { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Leaf, LockKeyhole, Sprout } from 'lucide-react';
import AppIcon from '../../components/ui/AppIcon.jsx';
import Character from '../../components/ui/Character.jsx';
import MapExplorer from '../../components/ui/MapExplorer.jsx';
import Tabs from '../../components/ui/Tabs.jsx';
import { LEGAL_NOTICE, references } from '../../data/citizenship/content.js';
import { proposalData } from '../../data/proposals/content.js';
import { mapData } from '../../data/proposals/maps.js';
import youthBackground from '../../../assets/fundos/fundo-juventude-viva.jpg';
import planetBackground from '../../../assets/fundos/fundo-herdeiros-da-terra.jpg';
import { optimizedImages } from '../../../assets/optimized/manifest.js';

function ProposalText({ proposal, isYouth }) {
  const categories = isYouth ? ['Direitos e legislação brasileira', 'Saúde e educação pública'] : ['Direitos e legislação brasileira', 'Educação ambiental'];
  const contextualReferences = references.filter((reference) => categories.includes(reference.category));
  return <Tabs label={`Texto da proposta ${proposal.number}`} initialTab="resumo" tabs={[
    { id: 'resumo', label: 'Resumo', content: <div className="legal-copy"><p><strong>Resumo:</strong> {proposal.summary}</p></div> },
    { id: 'artigos', label: 'Artigos', content: <div className="legal-copy"><p><strong>Ementa:</strong> {proposal.ementa}</p>{proposal.articles.map((article) => <article className="legal-article" key={article.heading}><p>{article.heading}</p>{article.items && <ol className="legal-incisos">{article.items.map((item) => <li key={item}>{item}</li>)}</ol>}</article>)}</div> },
    { id: 'justificativa', label: 'Justificativa', content: <div className="legal-copy"><h3>Justificativa</h3>{proposal.justification.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div> },
    { id: 'referencias', label: 'Referências', content: <div className="legal-copy"><p>Estas fontes apresentam direitos e políticas públicas relacionados ao tema. Elas contextualizam a proposta estudantil e não significam sua aprovação ou implementação.</p><ul>{contextualReferences.map(({ title, href }) => <li key={href}><a href={href} target="_blank" rel="noopener noreferrer">{title}</a></li>)}</ul></div> },
  ]} />;
}

function IndicatorCards({ items }) {
  return <div className="indicator-grid">{items.map((item) => <article className="content-card" key={item}><span className="indicator-mark"><AppIcon icon={Check} size="small" /></span><strong>{item}</strong></article>)}</div>;
}

function ProposalNavigation({ current, onNavigate }) {
  const other = current === 'juventude' ? proposalData.herdeiros : proposalData.juventude;
  return <div className="related-proposal"><div><span className="step-kicker">Continue conhecendo</span><h3>{other.title}</h3><p>Proposta de Projeto de Lei nº {other.number}</p></div><button className="button button-primary" type="button" onClick={() => onNavigate(other.route)}>Abrir proposta <AppIcon icon={ArrowRight} size="small" /></button></div>;
}

export default function ProposalPage({ proposal, onNavigate }) {
  const isYouth = proposal.id === 'juventude';
  const backgroundKey = isYouth
    ? 'fundos/fundo-juventude-viva.jpg'
    : 'fundos/fundo-herdeiros-da-terra.jpg';
  const backgroundVariants = optimizedImages[backgroundKey];
  const avifSrcSet = backgroundVariants?.avif
    ?.map(({ src, width }) => `${src} ${width}w`)
    .join(', ');
  const webpSrcSet = backgroundVariants?.webp
    ?.map(({ src, width }) => `${src} ${width}w`)
    .join(', ');
  const fallbackImage = isYouth ? youthBackground : planetBackground;
  const mapTitle = isYouth ? 'Rede de Cuidado' : 'Escola Verde';
  const mapDescription = isYouth ? 'Escolha um ponto da rede para conhecer uma ação prevista no Art. 3º da proposta.' : 'Escolha uma zona da escola para conhecer uma ação prevista no Art. 3º da proposta.';
  const steps = ['Tema e contexto', 'Mapa interativo', 'Indicadores', 'Texto da proposta'];
  const [activeStep, setActiveStep] = useState(0);
  const title = proposal.title.replace(/^Programa\s+/, '');
  return <main className={`proposal-page ${isYouth ? 'theme-youth' : 'theme-planet'}`}>
    <nav className="proposal-nav" aria-label="Navegação da proposta"><button className="button button-subtle" type="button" onClick={() => onNavigate('')}><AppIcon icon={ArrowLeft} size="small" /> Voltar à trilha</button><span>Proposta estudantil · {proposal.number}</span></nav>
    <header className="proposal-hero" id="topo">
      <div className="proposal-hero-copy">
        <span className="proposal-number">Proposta de Projeto de Lei nº {proposal.number}</span>
        <h1>{title}</h1>
        <p className="proposal-subtitle">{proposal.subtitle}</p>
        <p className="legal-notice"><strong>{LEGAL_NOTICE}</strong></p>
        <button className="button button-primary" type="button" onClick={() => { setActiveStep(0); document.getElementById('proposal-journey')?.scrollIntoView({ behavior: 'smooth' }); }}>Explorar proposta <AppIcon icon={ArrowRight} size="small" /></button>
      </div>
      <figure className="proposal-hero-illustration" aria-hidden="true">
        <picture>
          {avifSrcSet && <source type="image/avif" srcSet={avifSrcSet} sizes="(max-width: 760px) calc(100vw - 2rem), 48rem" />}
          {webpSrcSet && <source type="image/webp" srcSet={webpSrcSet} sizes="(max-width: 760px) calc(100vw - 2rem), 48rem" />}
          <img src={fallbackImage} alt="" loading="eager" decoding="async" />
        </picture>
      </figure>
    </header>
    <section className="proposal-journey" id="proposal-journey" aria-label="Conteúdo da proposta">
      <div className="proposal-stepper"><div className="proposal-stepper-heading"><span className="step-kicker">Explore em etapas</span><span aria-live="polite">Etapa {activeStep + 1} de {steps.length}</span></div><nav className="proposal-step-list" aria-label="Etapas da proposta">{steps.map((step, index) => <button type="button" key={step} aria-current={activeStep === index ? 'step' : undefined} onClick={() => setActiveStep(index)}><span>{String(index + 1).padStart(2, '0')}</span>{step}</button>)}</nav><div className="proposal-step-controls"><button className="button button-subtle" type="button" disabled={activeStep === 0} onClick={() => setActiveStep((step) => step - 1)}><AppIcon icon={ArrowLeft} size="small" /> Anterior</button><button className="button button-primary" type="button" disabled={activeStep === steps.length - 1} onClick={() => setActiveStep((step) => step + 1)}>Próxima <AppIcon icon={ArrowRight} size="small" /></button></div></div>
      <div className="proposal-step-content" key={activeStep}>
        {activeStep === 0 && <section className="section-card proposal-topic-section"><div className="section-heading"><span className="step-kicker">Tema e contexto</span><h2>{isYouth ? 'Acolhimento e bem-estar na escola' : 'Educação ambiental e responsabilidade'}</h2><p>{isYouth ? 'Uma leitura sobre cuidado, privacidade e caminhos de apoio propostos para o ambiente escolar.' : 'Uma leitura sobre as escolhas de hoje, o cuidado coletivo e a proteção das gerações futuras.'}</p></div>{isYouth ? <><ol className="illustrative-path"><li><span>Identificar</span><p>Ações periódicas nas escolas e unidades de saúde, com respeito à privacidade.</p></li><li><span>Orientar</span><p>Professores, profissionais de saúde e assistentes sociais reconhecem sinais e encaminham.</p></li><li><span>Encaminhar</span><p>As escolas e unidades de saúde podem acolher e orientar o encaminhamento a profissionais especializados.</p></li><li><span>Acompanhar</span><p>Relatórios anuais podem registrar atendimento, espera, encaminhamentos, capacitação e satisfação.</p></li></ol><div className="support-highlight"><div className="highlight-icon"><AppIcon icon={LockKeyhole} size="large" /></div><div><h3>Aviso de sigilo — Art. 5º</h3><p>O atendimento deverá respeitar a dignidade, a privacidade e o sigilo das informações pessoais dos jovens, conforme a legislação vigente.</p></div></div><div className="support-highlight cvv-highlight"><div className="highlight-character"><Character person="maria" pose="talk" alt="" /></div><div><span className="step-kicker">Apoio emocional</span><h3>CVV <span className="highlight-number">188</span></h3><p>Apoio emocional gratuito e sigiloso, disponível 24 horas por dia. O CVV não substitui acompanhamento psicológico ou atendimento clínico.</p><a className="button button-primary" href="https://www.cvv.org.br/" target="_blank" rel="noopener noreferrer">Site oficial do CVV</a></div></div></> : <><ol className="illustrative-path"><li><span>Hoje</span><p>As escolhas presentes afetam a qualidade do ar, da água, dos espaços verdes e da vida comunitária.</p></li><li><span>Responsabilidade</span><p>Hans Jonas apresenta o Princípio da Responsabilidade: nossas escolhas devem garantir a integridade da vida humana no futuro.</p></li><li><span>Futuro</span><p>O objetivo é proteger as gerações presentes e futuras, sem comprometer a sobrevivência com escolhas do presente.</p></li></ol><div className="comparison-grid"><article className="content-card"><h3><AppIcon icon={Leaf} size="medium" /> A Constituição já garante — Art. 225</h3><p>Todos têm direito a um meio ambiente ecologicamente equilibrado, bem de uso comum do povo e essencial à qualidade de vida.</p></article><article className="content-card"><h3><AppIcon icon={Sprout} size="medium" /> Nossa proposta sugere</h3><p>Ações educativas e estruturais para aproximar esse direito da rotina de crianças e adolescentes nas escolas públicas.</p></article></div><h3>Hans Jonas em linguagem simples</h3><p className="reading-copy">Hans Jonas afirmou que as escolhas do presente devem preservar a possibilidade de vida humana no futuro. Em termos simples: não devemos decidir hoje como quem destrói recursos ou oportunidades que outras pessoas também precisarão.</p></>}</section>}
        {activeStep === 1 && <section className="section-card proposal-map-section" id="mapa-proposta"><div className="section-heading"><span className="step-kicker">Mapa interativo</span><h2>{isYouth ? 'Mapa da Rede de Cuidado' : 'Escola Verde'}</h2><p>{mapDescription}</p></div><MapExplorer title={mapTitle} description={mapDescription} items={isYouth ? mapData.rede : mapData.escola} /></section>}
        {activeStep === 2 && <section className="section-card"><div className="section-heading"><span className="step-kicker">Acompanhamento</span><h2>Indicadores do Art. 7º</h2><p>Indicadores descritos no texto da proposta estudantil.</p></div><IndicatorCards items={isYouth ? ['Quantidade de jovens atendidos', 'Tempo de espera para atendimento especializado', 'Número de encaminhamentos realizados', 'Quantidade de profissionais capacitados', 'Avaliação da satisfação dos jovens e de suas famílias'] : ['Quantidade de crianças e adolescentes atendidos pelas ações', 'Quantidade de áreas verdes criadas ou recuperadas nas escolas', 'Número de professores capacitados em educação ambiental', 'Número de projetos de sustentabilidade implementados', 'Avaliação da satisfação dos alunos e do engajamento das famílias']} /></section>}
        {activeStep === 3 && <section className="section-card legal-section" id="texto-legal"><div className="section-heading"><span className="step-kicker">Texto integral</span><h2>Resumo e texto legal</h2><p>{LEGAL_NOTICE} As referências contextualizam o tema e não conferem vigência à proposta.</p></div><ProposalText proposal={proposal} isYouth={isYouth} /></section>}
      </div>
    </section>
    <ProposalNavigation current={proposal.id} onNavigate={onNavigate} /><footer className="app-footer"><p><strong>Proposta Estudantil nº {proposal.number}</strong></p><p>{LEGAL_NOTICE}</p><a href="#topo">Voltar ao topo</a></footer>
  </main>;
}
