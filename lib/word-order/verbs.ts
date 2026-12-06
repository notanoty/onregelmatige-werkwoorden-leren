import type { VerbId } from '@/lib/word-order/types';

export interface LabVerb {
  id: VerbId;
  infinitive: string;
  translation: string;
  /** English meaning of the base sentence with this verb. */
  sentenceTranslation: string;
  /** Separable prefix that splits off in main clauses (op-bellen). */
  separablePrefix?: string;
  /** Inseparable prefix, shown only for explanation (be-zoeken). */
  inseparablePrefix?: string;
  /** "Anna ___" in the present tense, without a separable prefix. */
  present3sg: string;
  /** Imperative, without a separable prefix. */
  imperative: string;
  /** Infinitive, without a separable prefix. */
  infinitiveBody: string;
  /** Past participle, without a separable prefix and without ge-. */
  participleBody: string;
  /** Whether the participle takes ge- (inseparable prefixes block it). */
  participleGe: boolean;
  /** Finite form of the perfect-tense auxiliary for "Anna". */
  auxiliary: 'heeft' | 'is';
}

export const LAB_VERBS: Record<VerbId, LabVerb> = {
  opbellen: {
    id: 'opbellen',
    infinitive: 'opbellen',
    sentenceTranslation: 'Anna is calling her mother tonight.',
    translation: 'to call (on the phone)',
    separablePrefix: 'op',
    present3sg: 'belt',
    imperative: 'bel',
    infinitiveBody: 'bellen',
    participleBody: 'beld',
    participleGe: true,
    auxiliary: 'heeft',
  },
  ophalen: {
    id: 'ophalen',
    infinitive: 'ophalen',
    sentenceTranslation: 'Anna is picking up her mother tonight.',
    translation: 'to pick up',
    separablePrefix: 'op',
    present3sg: 'haalt',
    imperative: 'haal',
    infinitiveBody: 'halen',
    participleBody: 'haald',
    participleGe: true,
    auxiliary: 'heeft',
  },
  bezoeken: {
    id: 'bezoeken',
    infinitive: 'bezoeken',
    sentenceTranslation: 'Anna is visiting her mother tonight.',
    translation: 'to visit',
    inseparablePrefix: 'be',
    present3sg: 'bezoekt',
    imperative: 'bezoek',
    infinitiveBody: 'bezoeken',
    participleBody: 'bezocht',
    participleGe: false,
    auxiliary: 'heeft',
  },
};

export const LAB_VERB_LIST: readonly LabVerb[] = Object.values(LAB_VERBS);
