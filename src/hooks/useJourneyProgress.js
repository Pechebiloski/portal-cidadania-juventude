import { useCallback, useEffect, useState } from 'react';
import { journeyStops } from '../data/content.js';

const STORAGE_KEY = 'trilha-cidadania-jornada-v1';
const validStopIds = new Set(journeyStops.map((stop) => stop.id));
const readErrorMessage = 'O progresso salvo não pôde ser lido neste aparelho.';
const writeErrorMessage =
  'O progresso está disponível nesta visita, mas não pôde ser salvo neste aparelho.';

function readProgress() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { completed: [], storageMessage: '' };

    const saved = JSON.parse(raw);
    if (
      !saved ||
      typeof saved !== 'object' ||
      Array.isArray(saved) ||
      saved.version !== 1 ||
      !Array.isArray(saved.completed) ||
      !saved.completed.every((id) => typeof id === 'string')
    ) {
      return { completed: [], storageMessage: '' };
    }

    return {
      completed: [...new Set(saved.completed.filter((id) => validStopIds.has(id)))],
      storageMessage: '',
    };
  } catch {
    return { completed: [], storageMessage: readErrorMessage };
  }
}

export default function useJourneyProgress() {
  const [progress, setProgress] = useState(readProgress);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ version: 1, completed: progress.completed }),
      );
      setProgress((current) =>
        current.storageMessage ? { ...current, storageMessage: '' } : current,
      );
    } catch {
      setProgress((current) =>
        current.storageMessage === writeErrorMessage
          ? current
          : { ...current, storageMessage: writeErrorMessage },
      );
    }
  }, [progress.completed]);

  const completeStop = useCallback((stopId) => {
    if (!validStopIds.has(stopId)) return;
    setProgress((current) =>
      current.completed.includes(stopId)
        ? current
        : {
            completed: [...current.completed, stopId],
            storageMessage: current.storageMessage,
          },
    );
  }, []);

  const restart = useCallback(() => {
    setProgress((current) => ({
      completed: [],
      storageMessage: current.storageMessage,
    }));
  }, []);

  return {
    completed: progress.completed,
    storageMessage: progress.storageMessage,
    completeStop,
    restart,
  };
}
