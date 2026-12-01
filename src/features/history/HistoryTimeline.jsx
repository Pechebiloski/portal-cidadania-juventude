import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import votingPhoto from '../../../assets/linha do tempo/primeirovotofeminino.jpg';
import laborPhoto from '../../../assets/linha do tempo/getulio-vargas-clt.jpg';
import constitutionPhoto from '../../../assets/linha do tempo/assinatura-constituiição1988.jpg';
import AppIcon from '../../components/ui/AppIcon.jsx';

const eventPhotos = {
  '1932': votingPhoto,
  '1943': laborPhoto,
  '1988': constitutionPhoto,
};

function dateTimeValue(item) {
  if (item.id === '1888') return '1888-05-13';
  return /^\d{4}$/.test(item.id) ? item.id : undefined;
}

export default function HistoryTimeline({ items }) {
  const [selectedEvent, setSelectedEvent] = useState(null);
  const dialogRef = useRef(null);
  const triggerRef = useRef(null);

  useEffect(() => {
    if (selectedEvent && dialogRef.current && !dialogRef.current.open) {
      dialogRef.current.showModal();
    }
  }, [selectedEvent]);

  function openPhoto(item, trigger) {
    triggerRef.current = trigger;
    setSelectedEvent(item);
  }

  function closePhoto() {
    if (dialogRef.current?.open) dialogRef.current.close();
    else setSelectedEvent(null);
  }

  function onPhotoClose() {
    setSelectedEvent(null);
    window.requestAnimationFrame(() => triggerRef.current?.focus());
  }

  return (
    <>
      <ol className="history-mural" aria-label="Acontecimentos históricos em ordem cronológica">
        {items.map((item, index) => {
          const photo = eventPhotos[item.id];
          const dateTime = dateTimeValue(item);
          return (
            <li className={`history-event${photo ? ' has-photo' : ' no-photo'}`} key={item.id}>
              <span className="history-event-node" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
              <article className="history-event-card">
                <header className="history-event-header">
                  <span className="history-event-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                  {dateTime ? <time dateTime={dateTime}>{item.date}</time> : <span>{item.date}</span>}
                </header>
                <h3>{item.title}</h3>
                {photo && (
                  <figure className="history-photo">
                    <button
                      type="button"
                      className="history-photo-trigger"
                      aria-label={`Ampliar fotografia relacionada a: ${item.title}`}
                      aria-haspopup="dialog"
                      onClick={(event) => openPhoto(item, event.currentTarget)}
                    >
                      <img src={photo} alt={item.imageAlt} loading="lazy" decoding="async" />
                      <span className="history-photo-action">Ampliar fotografia</span>
                    </button>
                    <figcaption>{item.imageCaption}</figcaption>
                    <p className="history-photo-credit">Crédito fotográfico original não informado no arquivo entregue.</p>
                  </figure>
                )}
                <p className="history-event-detail">{item.detail}</p>
                {item.sourceHref && (
                  <a className="history-event-source" href={item.sourceHref} target="_blank" rel="noopener noreferrer">
                    Contexto histórico: {item.source}
                  </a>
                )}
              </article>
            </li>
          );
        })}
      </ol>
      <dialog
        className="history-photo-dialog"
        ref={dialogRef}
        aria-labelledby="history-photo-title"
        onClose={onPhotoClose}
        onClick={(event) => {
          if (event.target === event.currentTarget) closePhoto();
        }}
      >
        {selectedEvent && (
          <>
            <div className="history-photo-dialog-heading">
              <div>
                <span className="step-kicker">{selectedEvent.date}</span>
                <h2 id="history-photo-title">{selectedEvent.title}</h2>
              </div>
              <button className="icon-button" type="button" aria-label="Fechar fotografia ampliada" onClick={closePhoto}>
                <AppIcon icon={X} size="medium" />
              </button>
            </div>
            <figure>
              <img src={eventPhotos[selectedEvent.id]} alt={selectedEvent.imageAlt} />
              <figcaption>
                <p>{selectedEvent.imageCaption}</p>
                <p className="history-photo-credit">Crédito fotográfico original não informado no arquivo entregue.</p>
                <p>{selectedEvent.detail}</p>
                {selectedEvent.sourceHref && (
                  <a href={selectedEvent.sourceHref} target="_blank" rel="noopener noreferrer">
                    Contexto histórico: {selectedEvent.source}
                  </a>
                )}
              </figcaption>
            </figure>
          </>
        )}
      </dialog>
    </>
  );
}
