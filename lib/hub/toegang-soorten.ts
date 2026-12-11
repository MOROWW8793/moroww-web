// Los van de servercode, zodat ook formulieren in de browser het kunnen gebruiken.
// Hoe een partner binnenkomt. De uitleg (waar, welke code) staat in 'toegang'.
export const toegangSoorten = [
  { sleutel: 'kluis', label: 'Sleutelkluis', vraag: 'Waar hangt de kluis, en wat is de code' },
  { sleutel: 'slim-slot', label: 'Slim slot', vraag: 'Welk slot, en hoe krijgt een partner toegang' },
  { sleutel: 'ter-plaatse', label: 'Iemand ter plaatse', vraag: 'Wie doet open, en hoe bereiken we die' },
  { sleutel: 'anders', label: 'Anders', vraag: 'Hoe komen we binnen' },
] as const;
export type ToegangSoort = (typeof toegangSoorten)[number]['sleutel'];
export const toegangLabel = (s: string | null | undefined) => toegangSoorten.find((t) => t.sleutel === s)?.label ?? null;
