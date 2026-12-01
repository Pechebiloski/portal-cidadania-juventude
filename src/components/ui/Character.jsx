import { useState } from 'react';
import mariaSticker from '../../../assets/movimento/maria/mariastckersalt.png';
import mariaTalk from '../../../assets/movimento/maria/maria-talk.png';
import mariaWow from '../../../assets/quizz/mariawuw.png';
import milenaHappy from '../../../assets/quizz/milenahappystcker.png';
import milenaTalk from '../../../assets/movimento/milena/milena-vogal.png';
import milenaWow from '../../../assets/movimento/milena/milenawow.png';
import geovanaHappy from '../../../assets/movimento/geovana/geovana-smile-nobg.png';
import geovanaTalk from '../../../assets/movimento/geovana/geovana-talk.png';
import geovanaWow from '../../../assets/quizz/geovana-wow.png';
import { optimizedImages } from '../../../assets/optimized/manifest.js';

function imageAsset(src, name) {
  return { src, variants: optimizedImages[name] };
}

function createSrcSet(variants = []) {
  return variants.map(({ src, width }) => `${src} ${width}w`).join(', ');
}

export const characterPoses = {
  maria: {
    hero: imageAsset(mariaSticker, 'mariastckersalt.png'),
    compactHero: imageAsset(mariaTalk, 'maria-talk.png'),
    talk: imageAsset(mariaTalk, 'maria-talk.png'),
    wow: imageAsset(mariaWow, 'mariawuw.png'),
    initial: 'M',
  },
  milena: {
    hero: imageAsset(milenaHappy, 'milenahappystcker.png'),
    compactHero: imageAsset(milenaTalk, 'milena-vogal.png'),
    talk: imageAsset(milenaTalk, 'milena-vogal.png'),
    wow: imageAsset(milenaWow, 'milenawow.png'),
    initial: 'M',
  },
  geovana: {
    hero: imageAsset(geovanaHappy, 'geovana-smile-nobg.png'),
    compactHero: imageAsset(geovanaHappy, 'geovana-smile-nobg.png'),
    talk: imageAsset(geovanaTalk, 'geovana-talk.png'),
    wow: imageAsset(geovanaWow, 'geovana-wow.png'),
    initial: 'G',
  },
};

export default function Character({
  person = 'maria',
  pose = 'hero',
  alt,
  className = '',
  priority = false,
  compactOnMobile = true,
  sizes = '(max-width: 999px) 28vw, (max-width: 1600px) 13vw, 10vw',
}) {
  const character = characterPoses[person] ?? characterPoses.maria;
  const currentImage = character[pose] ?? character.hero;
  const compactImage = compactOnMobile && pose === 'hero' ? character.compactHero : undefined;
  const src = currentImage.src;
  const compactSrc = compactImage?.src;
  const accessibleName = alt ?? person;
  const [failedSources, setFailedSources] = useState(() => new Set());

  if (failedSources.has(src) || (compactSrc && failedSources.has(compactSrc))) {
    return (
      <span className={`character-fallback ${className}`} role="img" aria-label={accessibleName}>
        {character.initial}
      </span>
    );
  }

  const image = (
    <img
      className={`character-image ${className}`}
      src={src}
      alt={accessibleName}
      onError={() => setFailedSources((current) => new Set([...current, src, ...(compactSrc ? [compactSrc] : [])]))}
      loading={priority ? 'eager' : 'lazy'}
      fetchpriority={priority ? 'high' : 'auto'}
      decoding="async"
      sizes={sizes}
    />
  );

  return (
    <picture className="character-picture">
      {compactImage?.variants?.avif?.length > 0 && (
        <source
          media="(max-width: 999px)"
          type="image/avif"
          srcSet={createSrcSet(compactImage.variants.avif)}
          sizes={sizes}
        />
      )}
      {compactImage?.variants?.webp?.length > 0 && (
        <source
          media="(max-width: 999px)"
          type="image/webp"
          srcSet={createSrcSet(compactImage.variants.webp)}
          sizes={sizes}
        />
      )}
      {currentImage.variants?.avif?.length > 0 && (
        <source type="image/avif" srcSet={createSrcSet(currentImage.variants.avif)} sizes={sizes} />
      )}
      {currentImage.variants?.webp?.length > 0 && (
        <source type="image/webp" srcSet={createSrcSet(currentImage.variants.webp)} sizes={sizes} />
      )}
      {image}
    </picture>
  );
}
