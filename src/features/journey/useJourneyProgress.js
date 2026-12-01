import { useCallback, useEffect, useState } from 'react';
import { collectionStickers, journeyStops } from '../../data/journey/content.js';

const STORAGE_KEY = 'trilha-cidadania-jornada-v1';
const LEGACY_BACKUP_KEY = `${STORAGE_KEY}-backup-v1`;
const validStopIds = new Set(journeyStops.map((stop) => stop.id));
const validStickerIds = new Set(collectionStickers.map((sticker) => sticker.id));
const legacyPoseOrder = ['talk', 'wow', 'hero'];
const legacyAssets = {
  maria: { hero: ['mariastckersalt.png', 'maria-talk.png'], talk: ['maria-talk.png'], wow: ['mariawuw.png'] },
  milena: { hero: ['milenahappystcker.png', 'milena-vogal.png'], talk: ['milena-vogal.png'], wow: ['milenawow.png'] },
  geovana: { hero: ['geovana-smile-nobg.png'], talk: ['geovana-talk.png'], wow: ['geovana-wow.png'] },
};
const safelyMappedLegacyRewards = {
  assistir: 'maria-talk',
  conhecer: 'milena-wow',
  compreender: 'geovana-hero',
  questionar: 'geovana-talk',
  propor: 'maria-wow',
  apoio: 'maria-talk',
  fontes: 'milena-wow',
};
const readErrorMessage = 'O progresso salvo não pôde ser lido neste aparelho.';
const writeErrorMessage = 'O progresso está disponível nesta visita, mas não pôde ser salvo neste aparelho.';

function emptyProgress() {
  return {
    completedStops: [],
    earnedStickerIds: [],
    legacyCompletedStops: [],
    legacyRewards: [],
    migratedRaw: '',
    canPersist: true,
    storageMessage: '',
  };
}

function migrateV1(saved, raw) {
  if (!Array.isArray(saved.completed) || !saved.completed.every((id) => typeof id === 'string')) return null;

  const legacyCompletedStops = [...new Set(saved.completed)];
  const completedStops = legacyCompletedStops.filter((id) => validStopIds.has(id));
  const legacyRewards = completedStops.map((stopId) => {
    const index = journeyStops.findIndex((stop) => stop.id === stopId);
    const stop = journeyStops[index];
    const pose = legacyPoseOrder[index % legacyPoseOrder.length];
    return {
      id: `legacy-${stopId}`,
      stopId,
      person: stop.sticker,
      pose,
      possibleAssets: legacyAssets[stop.sticker]?.[pose] ?? [],
    };
  });
  const earnedStickerIds = [...new Set(
    completedStops.map((stopId) => safelyMappedLegacyRewards[stopId]).filter(Boolean),
  )];

  return {
    completedStops,
    earnedStickerIds,
    legacyCompletedStops,
    legacyRewards,
    migratedRaw: raw,
    canPersist: true,
    storageMessage: '',
  };
}

function readProgress() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyProgress();

    const saved = JSON.parse(raw);
    if (!saved || typeof saved !== 'object' || Array.isArray(saved)) {
      return { ...emptyProgress(), canPersist: false, storageMessage: readErrorMessage };
    }

    if (saved.version === 1) {
      const migrated = migrateV1(saved, raw);
      return migrated ?? { ...emptyProgress(), canPersist: false, storageMessage: readErrorMessage };
    }

    if (
      saved.version !== 2 ||
      !Array.isArray(saved.completedStops) ||
      !Array.isArray(saved.earnedStickerIds) ||
      !Array.isArray(saved.legacyCompletedStops) ||
      !Array.isArray(saved.legacyRewards)
    ) {
      return { ...emptyProgress(), canPersist: false, storageMessage: readErrorMessage };
    }

    return {
      completedStops: [...new Set(saved.completedStops.filter((id) => validStopIds.has(id)))],
      earnedStickerIds: [...new Set(saved.earnedStickerIds.filter((id) => validStickerIds.has(id)))],
      legacyCompletedStops: [...new Set(saved.legacyCompletedStops.filter((id) => typeof id === 'string'))],
      legacyRewards: saved.legacyRewards.filter((reward) => reward && typeof reward.id === 'string'),
      migratedRaw: '',
      canPersist: true,
      storageMessage: '',
    };
  } catch {
    return { ...emptyProgress(), canPersist: false, storageMessage: readErrorMessage };
  }
}

export default function useJourneyProgress() {
  const [progress, setProgress] = useState(readProgress);

  useEffect(() => {
    if (!progress.canPersist) return;

    try {
      if (progress.migratedRaw && !window.localStorage.getItem(LEGACY_BACKUP_KEY)) {
        window.localStorage.setItem(LEGACY_BACKUP_KEY, progress.migratedRaw);
      }
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          version: 2,
          completedStops: progress.completedStops,
          earnedStickerIds: progress.earnedStickerIds,
          legacyCompletedStops: progress.legacyCompletedStops,
          legacyRewards: progress.legacyRewards,
        }),
      );
      setProgress((current) =>
        current.storageMessage || current.migratedRaw
          ? { ...current, migratedRaw: '', storageMessage: '' }
          : current,
      );
    } catch {
      setProgress((current) =>
        current.storageMessage === writeErrorMessage
          ? current
          : { ...current, storageMessage: writeErrorMessage },
      );
    }
  }, [
    progress.canPersist,
    progress.completedStops,
    progress.earnedStickerIds,
    progress.legacyCompletedStops,
    progress.legacyRewards,
    progress.migratedRaw,
  ]);

  const completeReward = useCallback((stopId, stickerId) => {
    if (!validStickerIds.has(stickerId) || (stopId && !validStopIds.has(stopId))) return;
    setProgress((current) => ({
      ...current,
      completedStops: stopId && !current.completedStops.includes(stopId)
        ? [...current.completedStops, stopId]
        : current.completedStops,
      earnedStickerIds: current.earnedStickerIds.includes(stickerId)
        ? current.earnedStickerIds
        : [...current.earnedStickerIds, stickerId],
    }));
  }, []);

  const restart = useCallback(() => {
    try {
      window.localStorage.removeItem(LEGACY_BACKUP_KEY);
    } catch {
      // The new empty progress remains usable for this visit if storage is unavailable.
    }
    setProgress(emptyProgress());
  }, []);

  return {
    completedStops: progress.completedStops,
    earnedStickerIds: progress.earnedStickerIds,
    legacyCompletedStops: progress.legacyCompletedStops,
    legacyRewards: progress.legacyRewards,
    storageMessage: progress.storageMessage,
    completeReward,
    restart,
  };
}
