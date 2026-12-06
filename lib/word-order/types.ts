/** What a word does in the sentence. Drives the chip colour. */
export type Role =
  | 'subject'
  | 'finite'
  | 'verbEnd'
  | 'prefix'
  | 'particle'
  | 'object'
  | 'time'
  | 'trigger'
  | 'niet'
  | 'context';

/**
 * Position in the topological ("veldenmodel") view of a clause. `context` is
 * the surrounding main clause (e.g. "Ik ben blij"), shown but not analysed.
 */
export type Slot = 'link' | 'voorveld' | 'linkerpool' | 'middenveld' | 'eindgroep' | 'context';

export interface Token {
  /** Stable across states, so the same word animates to its new place. */
  id: string;
  text: string;
  role: Role;
  slot: Slot;
  /** Written together with the previous token (op|belt, op|ge|beld). */
  glue?: boolean;
  /** Punctuation that follows the token (",", ".", "?", "!"). */
  suffix?: string;
}

export type Tense = 'present' | 'modal' | 'perfect' | 'modalPerfect';

export type VerbId = 'opbellen' | 'ophalen' | 'bezoeken';

export type Adverb = 'daarom' | 'toch' | 'dan' | 'misschien' | 'gelukkig';
export type QuestionWord = 'wanneer' | 'waarom' | 'wieSubject' | 'wieObject';
export type CoordinatingConjunction = 'en' | 'maar' | 'want' | 'of';
export type SubordinatingConjunction =
  | 'omdat'
  | 'dat'
  | 'als'
  | 'hoewel'
  | 'terwijl'
  | 'zodat'
  | 'voordat'
  | 'zodra';
export type IndirectWord = 'of' | 'wanneer' | 'waarom';

/** The word or construction the learner picked. */
export type Choice =
  | { kind: 'statement' }
  | { kind: 'front'; what: 'time' | 'object' }
  | { kind: 'adverb'; word: Adverb }
  | { kind: 'yesNo' }
  | { kind: 'wQuestion'; word: QuestionWord }
  | { kind: 'imperative' }
  | { kind: 'coordinating'; word: CoordinatingConjunction }
  | { kind: 'subordinating'; word: SubordinatingConjunction }
  | { kind: 'relative' }
  | { kind: 'indirect'; word: IndirectWord }
  | { kind: 'omTe' };

export interface LabState {
  choice: Choice;
  tense: Tense;
  verbId: VerbId;
  niet: boolean;
  /** Put the subordinate clause before the main clause (subordinating only). */
  bijzinFirst: boolean;
}

export type RuleId =
  | 'main'
  | 'front-time'
  | 'front-object'
  | 'adverb'
  | 'yes-no'
  | 'w-question'
  | 'imperative'
  | 'coordinating'
  | 'subordinating'
  | 'bijzin-first'
  | 'relative'
  | 'indirect'
  | 'om-te'
  | 'modal'
  | 'perfect'
  | 'cluster'
  | 'separable'
  | 'inseparable'
  | 'niet'
  | 'tempo';

export interface Rule {
  id: RuleId;
  title: string;
  /** Words that trigger the rule. Empty when it is not word-triggered. */
  triggers: string[];
  effect: string;
  /** State that demonstrates the rule in the lab; null for reference-only rules. */
  example: Partial<LabState> | null;
}

export interface BuiltSentence {
  tokens: Token[];
  /** Another correct order of the verb cluster, if there is one. */
  alternative?: string;
  /** Rules at work in this sentence, most specific first. */
  ruleIds: RuleId[];
}
