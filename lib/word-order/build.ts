import {
  COORDINATING,
  INDIRECT_CONTEXT,
  OM_TE_CONTEXT,
  QUESTION_WORDS,
  RELATIVE_CONTEXT,
  SUBORDINATING,
  type ContextClause,
} from '@/lib/word-order/rules';
import type {
  BuiltSentence,
  Choice,
  LabState,
  Role,
  RuleId,
  Slot,
  Tense,
  Token,
} from '@/lib/word-order/types';
import { LAB_VERBS, type LabVerb } from '@/lib/word-order/verbs';

export const DEFAULT_LAB_STATE: LabState = {
  choice: { kind: 'statement' },
  tense: 'present',
  verbId: 'opbellen',
  niet: false,
  bijzinFirst: false,
};

/** A token before it has been placed in a slot. */
type Part = Omit<Token, 'slot'>;

const part = (id: string, text: string, role: Role, glue = false): Part =>
  glue ? { id, text, role, glue } : { id, text, role };

// ---------------------------------------------------------------------------
// Which combinations make sense
// ---------------------------------------------------------------------------

/** Imperatives and om…te clauses have no finite verb to carry a tense. */
export const isTenseAllowed = (choice: Choice, tense: Tense): boolean =>
  tense === 'present' || (choice.kind !== 'imperative' && choice.kind !== 'omTe');

export const canPutBijzinFirst = (choice: Choice): boolean =>
  choice.kind === 'subordinating' &&
  SUBORDINATING.some((entry) => entry.word === choice.word && entry.canFront);

/** Repair a state so every option in it is compatible with the others. */
export const normalizeState = (state: LabState): LabState => ({
  ...state,
  tense: isTenseAllowed(state.choice, state.tense) ? state.tense : 'present',
  bijzinFirst: state.bijzinFirst && canPutBijzinFirst(state.choice),
});

/** Merge a partial state (e.g. a rule example) into the current one. */
export const applyPartial = (state: LabState, patch: Partial<LabState>): LabState => {
  const next = { ...state, ...patch };
  // A tense picked on its own wins over a clause type that cannot carry it.
  if (patch.tense && !patch.choice && !isTenseAllowed(next.choice, next.tense)) {
    next.choice = { kind: 'statement' };
  }
  return normalizeState(next);
};

export const choiceKey = (choice: Choice): string =>
  'word' in choice ? `${choice.kind}:${choice.word}` : 'what' in choice ? `front:${choice.what}` : choice.kind;

// ---------------------------------------------------------------------------
// Verb parts
// ---------------------------------------------------------------------------

/** op|bellen, or bezoeken. */
const infinitiveParts = (verb: LabVerb): Part[] =>
  verb.separablePrefix
    ? [part('prefix', verb.separablePrefix, 'prefix'), part('stem', verb.infinitiveBody, 'verbEnd', true)]
    : [part('stem', verb.infinitiveBody, 'verbEnd')];

/** op|ge|beld, ge|haald, or bezocht. */
const participleParts = (verb: LabVerb): Part[] => {
  const parts: Part[] = [];
  if (verb.separablePrefix) parts.push(part('prefix', verb.separablePrefix, 'prefix'));
  if (verb.participleGe) parts.push(part('ge', 'ge', 'prefix', parts.length > 0));
  parts.push(part('stem', verb.participleBody, 'verbEnd', parts.length > 0));
  return parts;
};

interface VerbForm {
  finite: Part;
  /** The non-finite verb parts in main-clause order (at the end of the clause). */
  end: Part[];
}

/** Verb parts as they appear in a main clause: finite verb + end group. */
const mainClauseVerb = (verb: LabVerb, tense: Tense, imperative: boolean): VerbForm => {
  switch (tense) {
    case 'present':
      return {
        finite: part('fin', imperative ? verb.imperative : verb.present3sg, 'finite'),
        end: verb.separablePrefix ? [part('prefix', verb.separablePrefix, 'prefix')] : [],
      };
    case 'modal':
      return { finite: part('fin', 'wil', 'finite'), end: infinitiveParts(verb) };
    case 'perfect':
      return { finite: part('fin', verb.auxiliary, 'finite'), end: participleParts(verb) };
    case 'modalPerfect':
      return {
        finite: part('fin', verb.auxiliary, 'finite'),
        end: [part('aux2', 'willen', 'verbEnd'), ...infinitiveParts(verb)],
      };
  }
};

/**
 * Verb parts at the end of a subordinate clause: everything together, the
 * finite verb included. Also returns another correct cluster order, if any.
 */
const subordinateClauseVerb = (
  verb: LabVerb,
  tense: Tense
): { cluster: Part[]; alternative?: Part[] } => {
  const { finite, end } = mainClauseVerb(verb, tense, false);
  if (tense === 'present') {
    // The prefix rejoins the finite verb: op|belt.
    return verb.separablePrefix
      ? { cluster: [end[0], { ...finite, glue: true }] }
      : { cluster: [finite] };
  }
  if (tense === 'modalPerfect') return { cluster: [finite, ...end] };
  // "heeft opgebeld" and "opgebeld heeft" are both standard.
  return { cluster: [finite, ...end], alternative: [...end, finite] };
};

/** te goes between a separable prefix and the stem: op te bellen. */
const teInfinitive = (verb: LabVerb): Part[] => {
  const te = part('te', 'te', 'particle');
  return verb.separablePrefix
    ? [part('prefix', verb.separablePrefix, 'prefix'), te, part('stem', verb.infinitiveBody, 'verbEnd')]
    : [te, part('stem', verb.infinitiveBody, 'verbEnd')];
};

// ---------------------------------------------------------------------------
// Assembly
// ---------------------------------------------------------------------------

type Field = readonly [Slot, ReadonlyArray<Part | null | false>];

const place = (fields: readonly Field[]): Token[] =>
  fields.flatMap(([slot, parts]) =>
    parts.filter((p): p is Part => Boolean(p)).map((p) => ({ ...p, slot }))
  );

const contextTokens = (
  context: ContextClause,
  order: 'normal' | 'inverted',
  subjectId = 'ctx-subj'
): Token[] => {
  const subject: Token = { id: subjectId, text: context.subject, role: 'context', slot: 'context' };
  const verb: Token = { id: 'ctx-verb', text: context.verb, role: 'context', slot: 'context' };
  const rest: Token[] = context.rest
    ? [{ id: 'ctx-rest', text: context.rest, role: 'context', slot: 'context' }]
    : [];
  return order === 'normal' ? [subject, verb, ...rest] : [verb, subject, ...rest];
};

const withSuffix = (tokens: Token[], suffix: string): Token[] =>
  tokens.length === 0
    ? tokens
    : [...tokens.slice(0, -1), { ...tokens[tokens.length - 1], suffix }];

const tokensText = (parts: readonly Part[]): string =>
  parts.map((p, i) => (i > 0 && !p.glue ? ' ' : '') + p.text).join('');

/** Plain-text rendering, with the first letter capitalised. */
export const sentenceText = (tokens: readonly Token[]): string => {
  const text = tokens
    .map((t, i) => (i > 0 && !t.glue ? ' ' : '') + t.text + (t.suffix ?? ''))
    .join('');
  return text.charAt(0).toUpperCase() + text.slice(1);
};

/** Build the base sentence as transformed by the learner's choices. */
export const buildSentence = (rawState: LabState): BuiltSentence => {
  const state = normalizeState(rawState);
  const { choice, tense, niet } = state;
  const verb = LAB_VERBS[state.verbId];
  const imperative = choice.kind === 'imperative';

  const subject = part('subj', 'Anna', 'subject');
  const time = part('time', 'vanavond', 'time');
  const object = part('obj', imperative ? 'je moeder' : 'haar moeder', 'object');
  const negation = niet && part('niet', 'niet', 'niet');

  const main = mainClauseVerb(verb, tense, imperative);
  const sub = subordinateClauseVerb(verb, tense);

  /** Normal main-clause order with `front` in the voorveld. */
  const mainClause = (front: Part | null, middle: ReadonlyArray<Part | null | false>, link?: Part) =>
    place([
      ['link', [link ?? null]],
      ['voorveld', [front]],
      ['linkerpool', [main.finite]],
      ['middenveld', [...middle, negation]],
      ['eindgroep', main.end],
    ]);

  /** Subordinate-clause order: introducer, middle field, all verbs at the end. */
  const subClause = (introducer: Part, middle: ReadonlyArray<Part | null | false>) =>
    place([
      ['linkerpool', [introducer]],
      ['middenveld', [...middle, negation]],
      ['eindgroep', sub.cluster],
    ]);

  let tokens: Token[];
  let end = '.';
  const rules: RuleId[] = [];
  let usesSubordinateOrder = false;

  switch (choice.kind) {
    case 'statement':
      tokens = mainClause(subject, [time, object]);
      rules.push('main');
      break;
    case 'front':
      tokens =
        choice.what === 'time'
          ? mainClause(time, [subject, object])
          : mainClause(object, [subject, time]);
      rules.push(choice.what === 'time' ? 'front-time' : 'front-object');
      break;
    case 'adverb':
      tokens = mainClause(part('trigger', choice.word, 'trigger'), [subject, time, object]);
      rules.push('adverb');
      break;
    case 'yesNo':
      tokens = mainClause(null, [subject, time, object]);
      end = '?';
      rules.push('yes-no');
      break;
    case 'wQuestion': {
      const text = QUESTION_WORDS.find((q) => q.value === choice.word)?.text ?? choice.word;
      // The question word takes over the id of the part it asks about, so
      // "vanavond" visibly turns into "wanneer" and moves to the front.
      if (choice.word === 'wanneer') tokens = mainClause(part('time', text, 'trigger'), [subject, object]);
      else if (choice.word === 'wieSubject') tokens = mainClause(part('subj', text, 'trigger'), [time, object]);
      else if (choice.word === 'wieObject') tokens = mainClause(part('obj', text, 'trigger'), [subject, time]);
      else tokens = mainClause(part('trigger', text, 'trigger'), [subject, time, object]);
      end = '?';
      rules.push('w-question');
      break;
    }
    case 'imperative':
      tokens = mainClause(null, [time, object]);
      end = '!';
      rules.push('imperative');
      break;
    case 'coordinating': {
      const entry = COORDINATING.find((c) => c.word === choice.word)!;
      const context = contextTokens(entry.context, 'normal');
      tokens = [
        ...(entry.comma ? withSuffix(context, ',') : context),
        ...mainClause(subject, [time, object], part('trigger', choice.word, 'trigger')),
      ];
      rules.push('coordinating', 'main');
      break;
    }
    case 'subordinating': {
      const entry = SUBORDINATING.find((c) => c.word === choice.word)!;
      const clause = subClause(part('trigger', choice.word, 'trigger'), [subject, time, object]);
      if (state.bijzinFirst) {
        tokens = [...withSuffix(clause, ','), ...contextTokens(entry.context, 'inverted')];
        rules.push('bijzin-first', 'subordinating');
      } else {
        const context = contextTokens(entry.context, 'normal');
        tokens = [...(entry.comma ? withSuffix(context, ',') : context), ...clause];
        rules.push('subordinating');
      }
      usesSubordinateOrder = true;
      break;
    }
    case 'relative':
      tokens = [
        ...contextTokens(RELATIVE_CONTEXT, 'normal'),
        ...subClause(part('subj', 'die', 'trigger'), [time, object]),
      ];
      rules.push('relative');
      usesSubordinateOrder = true;
      break;
    case 'indirect': {
      const clause =
        choice.word === 'wanneer'
          ? subClause(part('time', 'wanneer', 'trigger'), [subject, object])
          : subClause(part('trigger', choice.word, 'trigger'), [subject, time, object]);
      tokens = [...contextTokens(INDIRECT_CONTEXT, 'normal'), ...clause];
      rules.push('indirect');
      usesSubordinateOrder = true;
      break;
    }
    case 'omTe':
      // Anna moves into the main clause; the om-clause has no subject at all.
      tokens = [
        ...contextTokens({ subject: 'Anna', ...OM_TE_CONTEXT }, 'normal', 'subj'),
        ...place([
          ['linkerpool', [part('trigger', 'om', 'trigger')]],
          ['middenveld', [time, object, negation]],
          ['eindgroep', teInfinitive(verb)],
        ]),
      ];
      rules.push('om-te');
      break;
  }

  if (tense === 'modal') rules.push('modal');
  if (tense === 'perfect') rules.push('perfect');
  if (tense === 'modalPerfect') rules.push('cluster', 'perfect', 'modal');
  else if (usesSubordinateOrder && tense !== 'present') rules.push('cluster');
  rules.push(verb.separablePrefix ? 'separable' : 'inseparable');
  if (niet) rules.push('niet');

  return {
    tokens: withSuffix(tokens, end),
    alternative:
      usesSubordinateOrder && sub.alternative
        ? `${tokensText(sub.cluster)} → ${tokensText(sub.alternative)}`
        : undefined,
    ruleIds: [...new Set(rules)],
  };
};
