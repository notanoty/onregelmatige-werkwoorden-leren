import type {
  Adverb,
  CoordinatingConjunction,
  IndirectWord,
  QuestionWord,
  Rule,
  RuleId,
  SubordinatingConjunction,
  Tense,
} from '@/lib/word-order/types';

/** Every reason Dutch word order changes, in teaching order. */
export const RULES: readonly Rule[] = [
  {
    id: 'main',
    title: 'Main clause (V2)',
    triggers: [],
    effect:
      'The finite verb is always the 2nd element. Other verb parts and a separable prefix go to the very end.',
    example: { choice: { kind: 'statement' }, niet: false },
  },
  {
    id: 'front-time',
    title: 'Inversion: time or place first',
    triggers: ['vandaag', 'morgen', 'vanavond', 'nu', 'straks', 'hier', 'daar'],
    effect:
      'Anything other than the subject in 1st place pushes the subject behind the verb. The verb stays 2nd.',
    example: { choice: { kind: 'front', what: 'time' } },
  },
  {
    id: 'front-object',
    title: 'Inversion: object first',
    triggers: ['an object', 'a prepositional phrase (met de trein, in Utrecht…)'],
    effect: 'Same V2 rule: put the object first for emphasis and the subject moves behind the verb.',
    example: { choice: { kind: 'front', what: 'object' } },
  },
  {
    id: 'adverb',
    title: 'Inversion: linking adverbs',
    triggers: [
      'daarom',
      'toch',
      'dan',
      'daarna',
      'eerst',
      'misschien',
      'gelukkig',
      'bovendien',
      'ook',
      'dus*',
    ],
    effect:
      'They feel like conjunctions but they take the 1st position, so the verb comes next and the subject follows it. (*dus can also act as a conjunction without inversion.)',
    example: { choice: { kind: 'adverb', word: 'daarom' } },
  },
  {
    id: 'yes-no',
    title: 'Yes/no question',
    triggers: ['?'],
    effect: 'The finite verb moves to the very first position (V1). Everything else stays.',
    example: { choice: { kind: 'yesNo' } },
  },
  {
    id: 'w-question',
    title: 'Question word',
    triggers: ['wie', 'wat', 'waar', 'wanneer', 'waarom', 'hoe', 'welke', 'hoeveel'],
    effect:
      'The question word takes 1st place, then the verb, then the subject. If "wie" is the subject itself, nothing visibly inverts.',
    example: { choice: { kind: 'wQuestion', word: 'wanneer' } },
  },
  {
    id: 'imperative',
    title: 'Imperative',
    triggers: ['!'],
    effect: 'The verb (stem only) comes first and there is no subject. A separable prefix still goes to the end.',
    example: { choice: { kind: 'imperative' }, tense: 'present' },
  },
  {
    id: 'coordinating',
    title: 'Coordinating conjunctions',
    triggers: ['en', 'maar', 'want', 'of', 'dus*'],
    effect:
      'They stand outside the clause ("position 0"), so the clause after them keeps normal main-clause order.',
    example: { choice: { kind: 'coordinating', word: 'want' } },
  },
  {
    id: 'subordinating',
    title: 'Subordinating conjunctions (bijzin)',
    triggers: [
      'omdat',
      'dat',
      'als',
      'wanneer',
      'toen',
      'terwijl',
      'hoewel',
      'zodat',
      'voordat',
      'nadat',
      'totdat',
      'sinds',
      'zodra',
      'of (whether)',
    ],
    effect:
      'The subject comes right after the conjunction and ALL verbs go to the end. A separable prefix joins its verb again (opbelt).',
    example: { choice: { kind: 'subordinating', word: 'omdat' }, bijzinFirst: false },
  },
  {
    id: 'bijzin-first',
    title: 'Subordinate clause first',
    triggers: ['Omdat …,', 'Als …,', 'Hoewel …,'],
    effect:
      'The whole bijzin counts as the 1st element of the main clause, so the main clause starts with its verb: verb, comma, verb.',
    example: { choice: { kind: 'subordinating', word: 'omdat' }, bijzinFirst: true },
  },
  {
    id: 'relative',
    title: 'Relative clause',
    triggers: ['die', 'dat', 'waar-', 'wie', 'wat'],
    effect: 'A relative clause is a bijzin: the verbs go to the end.',
    example: { choice: { kind: 'relative' } },
  },
  {
    id: 'indirect',
    title: 'Indirect question',
    triggers: ['of', 'wie', 'wat', 'waar', 'wanneer', 'waarom', 'hoe'],
    effect:
      'After "Ik weet niet…" or "Ik vraag me af…" a question becomes a bijzin: no inversion, verbs at the end.',
    example: { choice: { kind: 'indirect', word: 'of' } },
  },
  {
    id: 'om-te',
    title: 'om … te + infinitive',
    triggers: ['om … te', 'zonder … te', 'in plaats van … te', '(proberen) te'],
    effect:
      'No subject and no finite verb. "te" goes right before the infinitive, between a separable prefix and its stem (op te bellen).',
    example: { choice: { kind: 'omTe' }, tense: 'present' },
  },
  {
    id: 'modal',
    title: 'Modal verbs',
    triggers: ['willen', 'kunnen', 'moeten', 'mogen', 'zullen', 'gaan'],
    effect:
      'The modal becomes the finite verb (2nd place). The main verb goes to the end as an infinitive, prefix attached (opbellen).',
    example: { tense: 'modal' },
  },
  {
    id: 'perfect',
    title: 'Perfect tense',
    triggers: ['hebben', 'zijn'],
    effect:
      'The auxiliary becomes the finite verb. The participle goes to the end, with ge- between a separable prefix and the stem (op-ge-beld).',
    example: { tense: 'perfect' },
  },
  {
    id: 'cluster',
    title: 'Verb clusters & double infinitive',
    triggers: ['modal + perfect', 'bijzin with 2+ verbs'],
    effect:
      'Several verbs line up at the end. With a modal in the perfect tense, the modal stays an infinitive instead of a participle: heeft willen opbellen (not *gewild).',
    example: { choice: { kind: 'subordinating', word: 'omdat' }, tense: 'modalPerfect' },
  },
  {
    id: 'separable',
    title: 'Separable verbs',
    triggers: ['op-', 'aan-', 'af-', 'mee-', 'uit-', 'terug-', 'weg-', 'door-', 'in-', 'na-'],
    effect:
      'In a main clause the prefix splits off and goes to the end. In a bijzin, an infinitive or a participle it stays attached, with te/ge in between where needed.',
    example: { verbId: 'opbellen' },
  },
  {
    id: 'inseparable',
    title: 'Inseparable prefixes',
    triggers: ['be-', 'ver-', 'ont-', 'her-', 'ge-', 'er-'],
    effect: 'These prefixes never split off, and the participle gets no ge- (bezocht).',
    example: { verbId: 'bezoeken' },
  },
  {
    id: 'niet',
    title: 'Negation with niet',
    triggers: ['niet'],
    effect:
      'niet goes after the definite object and time words, just before the verbs and prefix at the end of the clause.',
    example: { niet: true },
  },
  {
    id: 'tempo',
    title: 'Middle-field order (TeMPo)',
    triggers: ['tijd', 'manier', 'plaats'],
    effect:
      'Inside the middle of the clause the usual order is Time, Manner, Place (vanavond · met de fiets · naar huis). Pronouns come early.',
    example: null,
  },
];

export const RULES_BY_ID = Object.fromEntries(RULES.map((rule) => [rule.id, rule])) as Record<
  RuleId,
  Rule
>;

export const TENSE_OPTIONS: ReadonlyArray<{ value: Tense; label: string; hint: string }> = [
  { value: 'present', label: 'Present', hint: 'belt … op' },
  { value: 'modal', label: 'Modal', hint: 'wil … opbellen' },
  { value: 'perfect', label: 'Perfect', hint: 'heeft … opgebeld' },
  { value: 'modalPerfect', label: 'Modal + perfect', hint: 'heeft … willen opbellen' },
];

export const ADVERBS: readonly Adverb[] = ['daarom', 'toch', 'dan', 'misschien', 'gelukkig'];

export const QUESTION_WORDS: ReadonlyArray<{ value: QuestionWord; label: string; text: string }> = [
  { value: 'wanneer', label: 'wanneer', text: 'wanneer' },
  { value: 'waarom', label: 'waarom', text: 'waarom' },
  { value: 'wieSubject', label: 'wie (subject)', text: 'wie' },
  { value: 'wieObject', label: 'wie (object)', text: 'wie' },
];

export const INDIRECT_WORDS: readonly IndirectWord[] = ['of', 'wanneer', 'waarom'];

/** A surrounding main clause: subject, finite verb and the rest. */
export interface ContextClause {
  subject: string;
  verb: string;
  rest?: string;
}

export const COORDINATING: ReadonlyArray<{
  word: CoordinatingConjunction;
  context: ContextClause;
  comma: boolean;
}> = [
  { word: 'en', context: { subject: 'ik', verb: 'kook' }, comma: false },
  { word: 'maar', context: { subject: 'ik', verb: 'ben', rest: 'moe' }, comma: true },
  { word: 'want', context: { subject: 'ik', verb: 'ben', rest: 'blij' }, comma: true },
  { word: 'of', context: { subject: 'ik', verb: 'kom', rest: 'zelf' }, comma: true },
];

export const SUBORDINATING: ReadonlyArray<{
  word: SubordinatingConjunction;
  context: ContextClause;
  comma: boolean;
  /** Whether the bijzin can naturally come first. */
  canFront: boolean;
}> = [
  { word: 'omdat', context: { subject: 'ik', verb: 'ben', rest: 'blij' }, comma: false, canFront: true },
  { word: 'dat', context: { subject: 'ik', verb: 'denk' }, comma: false, canFront: true },
  { word: 'als', context: { subject: 'ik', verb: 'ben', rest: 'blij' }, comma: false, canFront: true },
  { word: 'hoewel', context: { subject: 'ik', verb: 'bel', rest: 'ook' }, comma: true, canFront: true },
  { word: 'terwijl', context: { subject: 'ik', verb: 'kook' }, comma: false, canFront: true },
  { word: 'zodat', context: { subject: 'ik', verb: 'ga', rest: 'weg' }, comma: true, canFront: false },
  { word: 'voordat', context: { subject: 'ik', verb: 'eet' }, comma: false, canFront: true },
  { word: 'zodra', context: { subject: 'ik', verb: 'kook' }, comma: false, canFront: true },
];

export const RELATIVE_CONTEXT: ContextClause = { subject: 'dat', verb: 'is', rest: 'de vrouw' };
export const INDIRECT_CONTEXT: ContextClause = { subject: 'ik', verb: 'vraag', rest: 'me af' };
export const OM_TE_CONTEXT = { verb: 'blijft', rest: 'thuis' } as const;
