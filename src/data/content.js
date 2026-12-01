// Compatibility barrel. New code should import from the feature-specific data modules.
export { LEGAL_NOTICE, constitutionUrl, rights, history, challenges, supportTabs, references } from './citizenship/content.js';
export { proposalData } from './proposals/content.js';
export { mapData } from './proposals/maps.js';
export { journeyStops, collectionStickers, collectionBonusQuestion } from './journey/content.js';
