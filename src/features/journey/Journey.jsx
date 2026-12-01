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
import AppIcon from '../../components/ui/AppIcon.jsx';
import Character from '../../components/ui/Character.jsx';
import { collectionBonusQuestion, collectionStickers, journeyStops } from '../../data/journey/content.js';
import useJourneyProgress from './useJourneyProgress.js';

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

const characterNames = {
  maria: 'Maria',
  milena: 'Millena',
  geovana: 'Geovana',
};

function StickerAlbum({ earnedStickerIds, legacyRewards, recentStickerId }) {
  const [selectedSticker, setSelectedSticker] = useState(null);
  const stickerDialogRef = useRef(null);
  const totalEarned = collectionStickers.filter((sticker) => earnedStickerIds.includes(sticker.id)).length;
  const remaining = collectionStickers.length - totalEarned;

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
      <div className={`album-summary${remaining === 0 ? ' is-complete' : ''}`} role="status" aria-live="polite">
        <strong>{totalEarned}/{collectionStickers.length} figurinhas</strong>
        <span>{remaining === 0 ? 'Coleção completa!' : `${remaining} para conquistar`}</span>
      </div>
      <div className="album-characters">
        {Object.entries(characterNames).map(([person, name]) => {
          const stickers = collectionStickers.filter((sticker) => sticker.person === person);
          const personEarned = stickers.filter((sticker) => earnedStickerIds.includes(sticker.id)).length;
          return (
            <section className="album-character" key={person} aria-labelledby={`album-${person}-title`}>
              <div className="album-character-heading">
                <h4 id={`album-${person}-title`}>{name}</h4>
                <span>{personEarned}/{stickers.length}</span>
              </div>
              <div className="album-grid">
                {stickers.map((sticker) => {
                  const earned = earnedStickerIds.includes(sticker.id);
                  const newlyEarned = recentStickerId === sticker.id;
                  const title = `Figurinha ${sticker.number} de ${name}`;
                  const slotClass = `album-slot${earned ? ' earned' : ''}${newlyEarned ? ' is-newly-earned' : ''}`;
                  return earned ? (
                    <button
                      className={slotClass}
                      type="button"
                      key={sticker.id}
                      aria-label={`Ver ${title} conquistada`}
                      aria-haspopup="dialog"
                      onClick={() => setSelectedSticker({ ...sticker, name })}
                    >
                      <Character
                        person={sticker.person}
                        pose={sticker.pose}
                        alt=""
                        compactOnMobile={false}
                        sizes="(max-width: 999px) 24vw, (max-width: 1600px) 8vw, 6vw"
                      />
                      {newlyEarned && <span className="new-sticker-label" aria-label="Figurinha recém-conquistada">Nova</span>}
                      <span className="album-caption">Nº {sticker.number}</span>
                    </button>
                  ) : (
                    <div
                      className={slotClass}
                      key={sticker.id}
                      role="img"
                      aria-label={`${title}: ainda bloqueada`}
                    >
                      <span className="sticker-silhouette" aria-hidden="true">?</span>
                      <span className="album-caption">Nº {sticker.number}</span>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
      {legacyRewards.length > 0 && (
        <p className="album-legacy-note">
          {legacyRewards.length} {legacyRewards.length === 1 ? 'registro anterior permanece' : 'registros anteriores permanecem'} preservados neste aparelho.
        </p>
      )}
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
              person={selectedSticker.person}
              pose={selectedSticker.pose}
              alt={`${selectedSticker.name}, figurinha ${selectedSticker.number} conquistada`}
              compactOnMobile={false}
              sizes="(max-width: 999px) 56vw, 12rem"
            />
            <h3 id="sticker-dialog-title">{selectedSticker.name} · figurinha {selectedSticker.number}</h3>
            <p>Figurinha conquistada</p>
          </>
        )}
      </dialog>
    </aside>
  );
}

export default function Journey({ onNavigate }) {
  const {
    completedStops,
    earnedStickerIds,
    legacyRewards,
    storageMessage,
    completeReward,
    restart: restartProgress,
  } = useJourneyProgress();
  const [activeStop, setActiveStop] = useState(null);
  const [phase, setPhase] = useState('reading');
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [recentStickerId, setRecentStickerId] = useState(null);
  const dialogRef = useRef(null);
  const triggerRef = useRef(null);
  const activeReward = collectionStickers.find((sticker) => sticker.id === activeStop?.rewardId);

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
    const correct = selectedAnswer === activeStop.correct;
    const newlyEarned = correct && !earnedStickerIds.includes(activeStop.rewardId);
    setFeedback({ correct, newlyEarned });
    if (correct) {
      completeReward(activeStop.isCollectionBonus ? null : activeStop.id, activeStop.rewardId);
      if (newlyEarned) setRecentStickerId(activeStop.rewardId);
    }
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
            const earned = completedStops.includes(stop.id);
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
        <StickerAlbum
          earnedStickerIds={earnedStickerIds}
          legacyRewards={legacyRewards}
          recentStickerId={recentStickerId}
        />
      </div>

      <div className="journey-progress" aria-live="polite">
        <span id="journey-progress-label">{completedStops.length} de {journeyStops.length} paradas</span>
        <div
          className="progress-segments"
          role="progressbar"
          aria-labelledby="journey-progress-label"
          aria-valuemin={0}
          aria-valuemax={journeyStops.length}
          aria-valuenow={completedStops.length}
        >
          {journeyStops.map((stop) => (
            <span className={completedStops.includes(stop.id) ? 'filled' : ''} key={stop.id} />
          ))}
        </div>
        <button
          className="button button-subtle"
          type="button"
          onClick={() => {
            if (window.confirm('Reiniciar a trilha e apagar as figurinhas conquistadas neste aparelho?')) {
              restartProgress();
              setRecentStickerId(null);
            }
          }}
        >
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
                <Character person={activeStop.sticker ?? activeStop.rewardPerson} pose="talk" alt="" />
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
                            person={activeStop.sticker ?? activeStop.rewardPerson}
                            pose={feedback.correct ? activeReward?.pose : 'talk'}
                            alt=""
                            compactOnMobile={false}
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
                          {feedback.correct === true && <strong>{feedback.newlyEarned ? 'Nova figurinha desbloqueada!' : 'Resposta correta.'}</strong>}
                          {feedback.correct === false && <strong>Quase.</strong>}
                        </div>
                        <span>
                          {feedback.correct === undefined
                            ? feedback.message
                            : feedback.correct && !feedback.newlyEarned
                              ? `${activeStop.explanation} Esta figurinha já foi conquistada.`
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
                        ? activeStop.isCollectionBonus ? 'Voltar ao álbum' : 'Continuar para a trilha'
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
      {completedStops.length === journeyStops.length && (
        <div className="completion-note" role="status">
          <Character person="geovana" pose="wow" alt="Geovana" />
          <div className="completion-copy">
          <h3>Trilha concluída.</h3>
          <p>Parabéns por concluir a trilha. Conheça as propostas estudantis e continue explorando os conteúdos do portal.</p>
          {!earnedStickerIds.includes(collectionBonusQuestion.rewardId) && (
            <div className="album-bonus">
              <p>A trilha terminou. Responda uma pergunta bônus para conquistar a última figurinha do álbum.</p>
              <button
                type="button"
                className="button button-primary"
                onClick={(event) => openStop({ ...collectionBonusQuestion, isCollectionBonus: true, rewardPerson: 'geovana', rewardPose: 'wow' }, event.currentTarget)}
              >
                Pergunta bônus do álbum
              </button>
            </div>
          )}
          {earnedStickerIds.includes(collectionBonusQuestion.rewardId) && <p className="album-complete-note">Álbum completo: as nove figurinhas foram conquistadas.</p>}
          <button type="button" className="button button-primary" onClick={() => onNavigate('juventude-viva')}>
            Conhecer as propostas
          </button>
          <a className="text-link completion-explore-link" href="#conteudo">Continuar explorando o portal</a>
          <aside className="completion-support-note" aria-labelledby="completion-support-title">
            <span className="step-kicker">Um canal para quando precisar</span>
            <h4 id="completion-support-title">Apoio emocional</h4>
            <p>Se você ou alguém precisar conversar, o CVV oferece apoio emocional gratuito e sigiloso pelo 188, 24 horas por dia. Esse canal não substitui acompanhamento psicológico ou atendimento clínico.</p>
            <a href="https://www.cvv.org.br/" target="_blank" rel="noopener noreferrer">Conheça o CVV</a>
          </aside>
          </div>
        </div>
      )}
    </section>
  );
}
