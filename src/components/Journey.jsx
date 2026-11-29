import {
  BookOpen,
  CalendarDays,
  CircleAlert,
  CircleCheck,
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
import AppIcon from './AppIcon.jsx';
import Character from './Character.jsx';
import { journeyStops } from '../data/content.js';
import useJourneyProgress from '../hooks/useJourneyProgress.js';

const stopIcons = {
  play: Play,
  book: BookOpen,
  calendar: CalendarDays,
  help: CircleHelp,
  scale: Scale,
  heart: HeartPulse,
  users: Users,
};

function ExternalOrInternalLink({ href, children }) {
  if (href.startsWith('#')) return <a href={href}>{children}</a>;
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

function StickerAlbum({ completed, recentStickerId }) {
  const stickerPoses = ['talk', 'wow', 'hero'];
  const [selectedSticker, setSelectedSticker] = useState(null);
  const stickerDialogRef = useRef(null);

  useEffect(() => {
    if (selectedSticker && stickerDialogRef.current && !stickerDialogRef.current.open) {
      stickerDialogRef.current.showModal();
    }
  }, [selectedSticker]);

  return (
    <aside className="sticker-album" aria-labelledby="album-title">
      <div className="section-heading compact-heading">
        <span className="step-kicker">Recompensa</span>
        <h3 id="album-title">Seu álbum</h3>
      </div>
      <div className="album-grid">
        {journeyStops.map((stop, index) => {
          const earned = completed.includes(stop.id);
          const newlyEarned = recentStickerId === stop.id;
          const slotClass = `album-slot${earned ? ' earned' : ''}${newlyEarned ? ' is-newly-earned' : ''}`;
          return (
            <div className="album-entry" key={stop.id}>
              {earned ? (
                <button
                  className={slotClass}
                  type="button"
                  aria-label={`Ver figurinha conquistada: ${stop.title}`}
                  aria-haspopup="dialog"
                  onClick={() => setSelectedSticker({ ...stop, pose: stickerPoses[index % stickerPoses.length] })}
                >
                  <Character
                    person={stop.sticker}
                    pose={stickerPoses[index % stickerPoses.length]}
                    alt=""
                    sizes="(max-width: 999px) 42vw, (max-width: 1600px) 6vw, 5vw"
                  />
                  {newlyEarned && <span className="new-sticker-label" aria-label="Figurinha recém-conquistada" title="Figurinha recém-conquistada">Nova</span>}
                  <span className="album-caption">{stop.title}</span>
                </button>
              ) : (
                <div className={slotClass} role="img" aria-label={`${stop.title}: figurinha ainda não conquistada`}>
                  <span className="sticker-silhouette" aria-hidden="true">?</span>
                  <span className="album-caption">{stop.title}</span>
                </div>
              )}
            </div>
          );
        })}
      </div>
      <dialog
        className="sticker-dialog"
        ref={stickerDialogRef}
        aria-labelledby="sticker-dialog-title"
        onClose={() => setSelectedSticker(null)}
      >
        {selectedSticker && (
          <>
            <button className="icon-button" type="button" aria-label="Fechar figurinha" onClick={() => stickerDialogRef.current?.close()}>
              <AppIcon icon={X} size="medium" />
            </button>
            <Character
              person={selectedSticker.sticker}
              pose={selectedSticker.pose}
              alt={`Figurinha conquistada na etapa ${selectedSticker.title}`}
              sizes="(max-width: 999px) 56vw, 12rem"
            />
            <h3 id="sticker-dialog-title">{selectedSticker.title}</h3>
            <p>Figurinha conquistada</p>
          </>
        )}
      </dialog>
    </aside>
  );
}

export default function Journey({ onNavigate }) {
  const {
    completed,
    storageMessage,
    completeStop,
    restart: restartProgress,
  } = useJourneyProgress();
  const [activeStop, setActiveStop] = useState(null);
  const [phase, setPhase] = useState('reading');
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [recentStickerId, setRecentStickerId] = useState(null);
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

  function submitAnswer() {
    if (!activeStop) return;
    if (feedback?.correct) {
      setRecentStickerId(activeStop.id);
      completeStop(activeStop.id);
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
                className={`journey-stop${earned ? ' is-complete' : ''}${activeStop?.id === stop.id ? ' is-current' : ''}`}
                key={stop.id}
                type="button"
                onClick={(event) => openStop(stop, event.currentTarget)}
                aria-describedby={`stop-state-${stop.id}`}
                aria-current={activeStop?.id === stop.id ? 'step' : undefined}
              >
                <span className="stop-icon" aria-hidden="true">
                    <AppIcon icon={earned ? Check : Icon} size="large" />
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
        <StickerAlbum completed={completed} recentStickerId={recentStickerId} />
      </div>

      <div className="journey-progress" aria-live="polite">
        <span id="journey-progress-label">{completed.length} de {journeyStops.length} paradas</span>
        <div
          className="progress-segments"
          role="progressbar"
          aria-labelledby="journey-progress-label"
          aria-valuemin={0}
          aria-valuemax={journeyStops.length}
          aria-valuenow={completed.length}
        >
          {journeyStops.map((stop) => (
            <span className={completed.includes(stop.id) ? 'filled' : ''} key={stop.id} />
          ))}
        </div>
        <button className="button button-subtle" type="button" onClick={restartProgress}>
          <AppIcon icon={RotateCcw} size="small" />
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
                <AppIcon icon={X} size="medium" />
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
                        key={
                          feedback.correct === undefined
                            ? feedback.message
                            : feedback.correct
                              ? 'correct'
                              : 'incorrect'
                        }
                        className={`quiz-feedback${feedback.correct ? ' correct' : feedback.correct === false ? ' incorrect' : ''}`}
                        role="status"
                      >
                        {feedback.correct !== undefined && (
                          <Character
                            className="feedback-character"
                            person={activeStop.sticker}
                            pose={feedback.correct ? 'wow' : 'talk'}
                            alt=""
                          />
                        )}
                        <div className="quiz-feedback-heading">
                          <AppIcon
                            icon={
                              feedback.correct === true
                                ? CircleCheck
                                : feedback.correct === false
                                  ? CircleAlert
                                  : CircleHelp
                            }
                            size="small"
                          />
                          {feedback.correct === true && <strong>Acertou.</strong>}
                          {feedback.correct === false && <strong>Quase.</strong>}
                        </div>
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
          <Character person="geovana" pose="wow" alt="Geovana" />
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
