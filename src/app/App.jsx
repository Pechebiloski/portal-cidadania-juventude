import { useEffect, useState } from 'react';
import { Play } from 'lucide-react';
import AppIcon from '../components/ui/AppIcon.jsx';
import { Footer, Header, MobileNavigation, navigation, sectionIcons } from '../components/layout/PortalShell.jsx';
import Journey from '../features/journey/Journey.jsx';
import PortalContent from '../features/citizenship/PortalContent.jsx';
import ProposalPage from '../features/proposals/ProposalPage.jsx';
import { proposalData } from '../data/proposals/content.js';

function getProposalFromLocation() {
  const slug = new URLSearchParams(window.location.search).get('proposta');
  if (slug === proposalData.juventude.route) return proposalData.juventude;
  if (slug === proposalData.herdeiros.route) return proposalData.herdeiros;
  return null;
}

function App() {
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
        <PortalContent onNavigate={navigate} />
      </main>
      <Footer />
    </div>
  );
}

export default App;
