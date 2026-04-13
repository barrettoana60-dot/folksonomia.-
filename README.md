import { normalizeTag, tokenize, tokenBigrams, charNgrams } from '@/lib/normalization';

export function buildFeatureSet({ tag, work, justification = '', institutionalVocabulary = [] }) {
  const normalizedTag = normalizeTag(tag);
  const normalizedDescription = normalizeTag(work?.description || '');
  const normalizedInstitutional = normalizeTag(work?.institutionDescription || '');
  const normalizedArtist = normalizeTag(work?.artist || '');
  const normalizedPlace = normalizeTag(work?.place || '');
  const normalizedPeriod = normalizeTag(work?.period || '');
  const normalizedTechnique = normalizeTag(work?.technique || '');
  const normalizedMaterial = normalizeTag(work?.material || '');
  const normalizedJustification = normalizeTag(justification || '');
  const tagTokens = tokenize(normalizedTag);
  const featureSet = new Set(['bias', `len:${tagTokens.length}`, `chars:${normalizedTag.length > 12 ? 'longa' : normalizedTag.length > 6 ? 'media' : 'curta'}`]);
  for (const token of tagTokens) featureSet.add(`tag:${token}`);
  for (const bigram of tokenBigrams(normalizedTag)) featureSet.add(`tag_bigram:${bigram}`);
  for (const trigram of charNgrams(normalizedTag, 3)) featureSet.add(`tag_tri:${trigram}`);
  for (const token of tokenize(normalizedDescription).slice(0, 20)) featureSet.add(`ctx:${token}`);
  for (const token of tokenize(normalizedInstitutional).slice(0, 20)) featureSet.add(`inst:${token}`);
  for (const token of tokenize(normalizedJustification).slice(0, 15)) featureSet.add(`why:${token}`);
  if (normalizedArtist) featureSet.add(`artist:${normalizedArtist}`);
  if (normalizedPlace) featureSet.add(`place:${normalizedPlace}`);
  if (normalizedPeriod) featureSet.add(`period:${normalizedPeriod}`);
  if (normalizedTechnique) featureSet.add(`technique:${normalizedTechnique}`);
  if (normalizedMaterial) featureSet.add(`material:${normalizedMaterial}`);
  if (tagTokens.some((token) => institutionalVocabulary.includes(token))) featureSet.add('signal:institutional_overlap');
  if (tagTokens.some((token) => ['ouro', 'bronze', 'ferro', 'barro', 'madeira', 'tecido', 'papel'].includes(token))) featureSet.add('hint:material');
  if (tagTokens.some((token) => ['óleo', 'aquarela', 'gravura', 'escultura', 'xilogravura', 'pintura'].includes(token))) featureSet.add('hint:tecnica');
  if (tagTokens.some((token) => ['renascimento', 'barroco', 'modernismo', 'contemporaneo', 'colonial'].includes(token))) featureSet.add('hint:periodo');
  if (tagTokens.some((token) => ['mulher', 'trabalho', 'familia', 'religiao', 'guerra', 'corpo', 'identidade'].includes(token))) featureSet.add('hint:tema');
  if (tagTokens.some((token) => ['rio', 'brasil', 'paris', 'florenca', 'sao', 'espanha'].includes(token))) featureSet.add('hint:lugar');
  if (tagTokens.some((token) => ['maria', 'jesus', 'picasso', 'tarsila', 'leonardo', 'vincent'].includes(token))) featureSet.add('hint:pessoa');
  return Array.from(featureSet);
}

export function buildInstitutionalVocabulary(works) {
  return works.flatMap((work) => [
    ...tokenize(work.description || ''),
    ...tokenize(work.institutionDescription || ''),
    ...tokenize(work.artist || ''),
    ...tokenize(work.place || ''),
    ...tokenize(work.period || ''),
    ...tokenize(work.technique || ''),
    ...tokenize(work.material || '')
  ]);
}
