import {
  BookOpen,
  CalendarDays,
  Check,
  CircleHelp,
  HeartPulse,
  Leaf,
  Play,
  RotateCcw,
  Scale,
  Users,
  X,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import Character from './Character.jsx';
import { journeyStops } from '../data/content.js';

const STORAGE_KEY = 'trilha-cidadania-jornada-v1';
const validIds = new Set(journeyStops.map((stop) => stop.id));
const stopIcons = {
  play: Play,
  book: BookOpen,
  calendar: CalendarDays,
  help: CircleHelp,
  scale: Scale,
  heart: HeartPulse,
  users: Users,
};

function readProgress() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { completed: [], storageError: false };
    const saved = JSON.parse(raw);
    if (
      !saved ||
      typeof saved !== 'object' ||
      saved.version !== 1 ||
      !Array.isArray(saved.completed) ||
      !saved.completed.every((id) => typeof id === 'string')
    ) {
      return { completed: [], storageError: false };
    }
    return {
      completed: [...new Set(saved.completed.filter((id) => validIds.has(id)))],
      storageError: false,
    };
  } catch {
    return { completed: [], storageError: true };
  }
}

function writeProgress(completed) {
  try {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ version: 1, completed: [...completed] }),
    );
    return true;
  } catch {
    return false;
  }
}

function ExternalOrInternalLink({ href, children }) {
  if (href.startsWith('#')) return <a href={href}>{children}</a>;
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

function StickerAlbum({ completed }) {
  return (
    <aside className="sticker-album" aria-labelledby="album-title">
      <div className="section-heading compact-heading">
        <span className="step-kicker">Recompensa</span>
        <h3 id="album-title">Seu álbum</h3>
      </div>
      <div className="album-grid">
        {journeyStops.map((stop) => {
          const earned = completed.includes(stop.id);
          return (
            <div
              className={`album-slot${earned ? ' earned' : ''}`}
              key={stop.id}
              aria-label={`${stop.title}: ${earned ? 'figurinha conquistada' : 'figurinha ainda não conquistada'}`}
            >
              {earned ? (
                <Character person={stop.sticker} pose="wow" alt="" />
              ) : (
                <span className="sticker-silhouette" aria-hidden="true">
                  ?
                </span>
              )}
              <span className="album-caption">{stop.title}</span>
            </div>
          );
        })}
      </div>
    </aside>
  );
}

export default function Journey({ onNavigate }) {
  const [initial] = useState(readProgress);
  const [completed, setCompleted] = useState(initial.completed);
  const [storageMessage, setStorageMessage] = useState(
    initial.storageError ? 'O progresso salvo não pôde ser lido neste aparelho.' : '',
  );
  const [activeStop, setActiveStop] = useState(null);
  const [phase, setPhase] = useState('reading');
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const dialogRef = useRef(null);
  const triggerRef = useRef(null);

  useEffect(() => {
    if (activeStop && dialogRef.current && !dialogRef.current.open) {
      dialogRef.current.showModal();
    }
  }, [activeStop]);

  function openStop(stop, trigger) {
    triggerRef.current = trigger;
    setActiveStop(stop);
    setPhase('reading');
    setSelectedAnswer(null);
    setFeedback(null);
  }

  function closeStop() {
    if (dialogRef.current?.open) dialogRef.current.close();
    else {
      setActiveStop(null);
      window.requestAnimationFrame(() => triggerRef.current?.focus());
    }
  }

  function onDialogClose() {
    setActiveStop(null);
    setSelectedAnswer(null);
    setFeedback(null);
    window.requestAnimationFrame(() => triggerRef.current?.focus());
  }

  function saveCompleted(nextCompleted) {
    setCompleted(nextCompleted);
    setStorageMessage(
      writeProgress(nextCompleted)
        ? ''
        : 'O progresso está disponível nesta visita, mas não pôde ser salvo neste aparelho.',
    );
  }

  function submitAnswer() {
    if (!activeStop) return;
    if (feedback?.correct) {
      const next = [...new Set([...completed, activeStop.id])];
      saveCompleted(next);
      closeStop();
      return;
    }
    if (feedback && !feedback.correct) {
      setSelectedAnswer(null);
      setFeedback(null);
      return;
    }
    if (selectedAnswer === null) {
      setFeedback({ message: 'Escolha uma resposta para continuar.' });
      return;
    }
    setFeedback({ correct: selectedAnswer === activeStop.correct });
  }

  function restart() {
    saveCompleted([]);
  }

  return (
    <section className="section-card journey-section" id="trilha" aria-labelledby="journey-title">
      <div className="section-heading">
        <span className="step-kicker">Trilha jogável</span>
        <h2 id="journey-title">Sua jornada pela cidadania</h2>
        <p>Escolha qualquer parada. Não há bloqueios: cada etapa continua disponível em qualquer ordem.</p>
      </div>

      <div className="journey-layout">
        <div className="journey-stops" aria-label="Paradas da trilha">
          {journeyStops.map((stop, index) => {
            const Icon = stopIcons[stop.icon] ?? Leaf;
            const earned = completed.includes(stop.id);
            return (
              <button
                className={`journey-stop${earned ? ' is-complete' : ''}`}
                key={stop.id}
                type="button"
                onClick={(event) => openStop(stop, event.currentTarget)}
                aria-describedby={`stop-state-${stop.id}`}
              >
                <span className="stop-icon" aria-hidden="true">
                  {earned ? <Check size={26} /> : <Icon size={26} />}
                </span>
                <span className="stop-copy">
                  <span className="stop-number">Parada {index + 1}</span>
                  <span className="stop-title">{stop.title}</span>
                  <span className="stop-state" id={`stop-state-${stop.id}`}>
                    {earned ? 'Concluída' : 'Disponível'}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
        <StickerAlbum completed={completed} />
      </div>

      <div className="journey-progress" aria-live="polite">
        <span>{completed.length} de {journeyStops.length} paradas</span>
        <div className="progress-segments" aria-hidden="true">
          {journeyStops.map((stop) => (
            <span className={completed.includes(stop.id) ? 'filled' : ''} key={stop.id} />
          ))}
        </div>
        <button className="button button-subtle" type="button" onClick={restart}>
          <RotateCcw size={18} aria-hidden="true" />
          Recomeçar trilha
        </button>
      </div>
      {storageMessage && <p className="storage-message" role="status">{storageMessage}</p>}

      <dialog
        className="journey-dialog"
        ref={dialogRef}
        aria-labelledby="dialog-title"
        onClose={onDialogClose}
      >
        {activeStop && (
          <>
            <div className="dialog-top">
              <span className="step-kicker">{phase === 'reading' ? 'Leitura' : 'Pergunta'}</span>
              <button className="icon-button" type="button" onClick={closeStop} aria-label="Fechar parada">
                <X size={22} />
              </button>
            </div>
            <div className="dialog-content">
              <div className="dialog-character" aria-hidden="true">
                <Character person={activeStop.sticker} pose="talk" alt="" />
              </div>
              <div className="dialog-copy">
                <h2 id="dialog-title">{activeStop.title}</h2>
                {phase === 'reading' ? (
                  <>
                    <p className="reading-card">{activeStop.read}</p>
                    <button className="button button-primary" type="button" onClick={() => setPhase('quiz')}>
                      Continuar para a pergunta
                    </button>
                  </>
                ) : (
                  <>
                    <fieldset className="quiz-fieldset">
                      <legend>{activeStop.question}</legend>
                      {activeStop.options.map((option, index) => (
                        <label className="quiz-option" key={option}>
                          <input
                            type="radio"
                            name={`answer-${activeStop.id}`}
                            value={index}
                            checked={selectedAnswer === index}
                            onChange={() => {
                              setSelectedAnswer(index);
                              setFeedback(null);
                            }}
                          />
                          <span>{option}</span>
                        </label>
                      ))}
                    </fieldset>
                    {feedback && (
                      <div
                        className={`quiz-feedback${feedback.correct ? ' correct' : feedback.correct === false ? ' incorrect' : ''}`}
                        role="status"
                      >
                        {feedback.correct === true && <strong>Acertou.</strong>}
                        {feedback.correct === false && <strong>Quase.</strong>}
                        <span>
                          {feedback.correct === undefined
                            ? feedback.message
                            : activeStop.explanation}
                        </span>
                        {feedback.correct !== undefined && (
                          <p>
                            Fonte: <ExternalOrInternalLink href={activeStop.sourceHref}>
                              {activeStop.source}
                            </ExternalOrInternalLink>
                          </p>
                        )}
                      </div>
                    )}
                    <button className="button button-primary" type="button" onClick={submitAnswer}>
                      {feedback?.correct
                        ? 'Concluir e ganhar figurinha'
                        : feedback?.correct === false
                          ? 'Tentar novamente'
                          : 'Conferir resposta'}
                    </button>
                  </>
                )}
              </div>
            </div>
          </>
        )}
      </dialog>
      {completed.length === journeyStops.length && (
        <div className="completion-note" role="status">
          <h3>Trilha concluída.</h3>
          <p>Confira as propostas e os canais de apoio, incluindo o CVV 188.</p>
          <button type="button" className="text-link" onClick={() => onNavigate('juventude-viva')}>
            Conhecer as propostas
          </button>
        </div>
      )}
    </section>
  );
}
