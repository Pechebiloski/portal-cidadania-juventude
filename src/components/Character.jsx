import { useState } from 'react';
import mariaAceno from '../../assets/maria-aceno.png';
import mariaTalk from '../../assets/maria-talk.png';
import mariaWow from '../../assets/mariawuw.png';
import milenaHappy from '../../assets/milenahappystcker.png';
import milenaTalk from '../../assets/milena-vogal.png';
import milenaWow from '../../assets/milenawow.png';
import geovanaHappy from '../../assets/geovana-smile-nobg.png';
import geovanaTalk from '../../assets/geovana-talk.png';
import geovanaWow from '../../assets/geovana-wow.png';

export const characterPoses = {
  maria: {
    hero: mariaAceno,
    talk: mariaTalk,
    wow: mariaWow,
    initial: 'M',
  },
  milena: {
    hero: milenaHappy,
    talk: milenaTalk,
    wow: milenaWow,
    initial: 'M',
  },
  geovana: {
    hero: geovanaHappy,
    talk: geovanaTalk,
    wow: geovanaWow,
    initial: 'G',
  },
};

export default function Character({
  person = 'maria',
  pose = 'hero',
  alt,
  className = '',
}) {
  const [failed, setFailed] = useState(false);
  const character = characterPoses[person] ?? characterPoses.maria;
  const src = character[pose] ?? character.hero;
  const accessibleName = alt || person;

  if (failed) {
    return (
      <span className={`character-fallback ${className}`} role="img" aria-label={accessibleName}>
        {character.initial}
      </span>
    );
  }

  return (
    <img
      className={`character-image ${className}`}
      src={src}
      alt={accessibleName}
      onError={() => setFailed(true)}
      loading={pose === 'hero' ? 'eager' : 'lazy'}
      decoding="async"
    />
  );
}
