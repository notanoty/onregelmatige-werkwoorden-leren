'use client';

import { canPutBijzinFirst, choiceKey, isTenseAllowed } from '@/lib/word-order/build';
import {
  ADVERBS,
  COORDINATING,
  INDIRECT_WORDS,
  QUESTION_WORDS,
  SUBORDINATING,
  TENSE_OPTIONS,
} from '@/lib/word-order/rules';
import type { Choice, LabState } from '@/lib/word-order/types';
import { LAB_VERB_LIST } from '@/lib/word-order/verbs';
import { cn } from '@/lib/utils';

const Chip = ({
  active,
  disabled,
  title,
  onClick,
  children,
}: {
  active: boolean;
  disabled?: boolean;
  title?: string;
  onClick: () => void;
  children: React.ReactNode;
}) => (
  <button
    type="button"
    aria-pressed={active}
    disabled={disabled}
    title={title}
    onClick={onClick}
    className={cn(
      'rounded-lg border-2 border-foreground px-3 py-1.5 text-sm font-semibold transition-transform',
      'outline-none focus-visible:ring-3 focus-visible:ring-ring/50',
      active ? 'bg-foreground text-background' : 'bg-card text-foreground hover:scale-105',
      disabled && 'cursor-not-allowed opacity-40 hover:scale-100'
    )}
  >
    {children}
  </button>
);

const Group = ({ title, hint, children }: { title: string; hint: string; children: React.ReactNode }) => (
  <fieldset className="flex flex-col gap-2">
    <legend className="mb-2 flex flex-wrap items-baseline gap-x-2">
      <span className="text-sm font-bold uppercase tracking-wider text-foreground">{title}</span>
      <span className="text-sm text-muted-foreground">{hint}</span>
    </legend>
    <div className="flex flex-wrap gap-2">{children}</div>
  </fieldset>
);

const PRESENT_ONLY = 'Only works in the present tense: there is no finite verb to carry a tense.';

/** Every option the learner can click to change the sentence. */
export const LabControls = ({
  state,
  onChange,
}: {
  state: LabState;
  onChange: (patch: Partial<LabState>) => void;
}) => {
  const active = choiceKey(state.choice);
  const choiceChip = (choice: Choice, label: React.ReactNode) => (
    <Chip
      key={choiceKey(choice)}
      active={active === choiceKey(choice)}
      onClick={() => onChange({ choice })}
    >
      {label}
    </Chip>
  );

  return (
    <div className="flex flex-col gap-6">
      <Group title="Start of the sentence" hint="anything but the subject first → verb and subject swap">
        {choiceChip({ kind: 'statement' }, 'Anna … (base)')}
        {choiceChip({ kind: 'front', what: 'time' }, 'vanavond …')}
        {choiceChip({ kind: 'front', what: 'object' }, 'haar moeder …')}
        {ADVERBS.map((word) => choiceChip({ kind: 'adverb', word }, `${word} …`))}
      </Group>

      <Group title="Questions & commands" hint="verb first, or question word + verb">
        {choiceChip({ kind: 'yesNo' }, 'yes/no ?')}
        {QUESTION_WORDS.map(({ value, label }) => choiceChip({ kind: 'wQuestion', word: value }, `${label} ?`))}
        <Chip
          active={active === 'imperative'}
          title={PRESENT_ONLY}
          onClick={() => onChange({ choice: { kind: 'imperative' } })}
        >
          command !
        </Chip>
      </Group>

      <Group title="Coordinating conjunctions" hint="no change at all">
        {COORDINATING.map(({ word }) => choiceChip({ kind: 'coordinating', word }, word))}
      </Group>

      <Group title="Subordinating conjunctions" hint="bijzin: all verbs to the end">
        {SUBORDINATING.map(({ word }) => choiceChip({ kind: 'subordinating', word }, word))}
        <label
          className={cn(
            'ml-1 flex items-center gap-2 text-sm font-semibold',
            !canPutBijzinFirst(state.choice) && 'opacity-40'
          )}
          title={
            canPutBijzinFirst(state.choice)
              ? undefined
              : 'Pick a subordinating conjunction that can start a sentence (not zodat).'
          }
        >
          <input
            type="checkbox"
            className="size-4 accent-foreground"
            checked={state.bijzinFirst}
            disabled={!canPutBijzinFirst(state.choice)}
            onChange={(event) => onChange({ bijzinFirst: event.target.checked })}
          />
          Bijzin first
        </label>
      </Group>

      <Group title="Other bijzinnen" hint="relative clauses, indirect questions, om … te">
        {choiceChip({ kind: 'relative' }, 'die (relative)')}
        {INDIRECT_WORDS.map((word) => choiceChip({ kind: 'indirect', word }, `vraag me af ${word} …`))}
        <Chip
          active={active === 'omTe'}
          title={PRESENT_ONLY}
          onClick={() => onChange({ choice: { kind: 'omTe' } })}
        >
          om … te
        </Chip>
      </Group>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_auto]">
        <Group title="Verb form" hint="which verb is 2nd, which go to the end">
          {TENSE_OPTIONS.map(({ value, label, hint }) => {
            const allowed = isTenseAllowed(state.choice, value);
            return (
              <Chip
                key={value}
                active={state.tense === value}
                disabled={!allowed}
                title={allowed ? hint : PRESENT_ONLY}
                onClick={() => onChange({ tense: value })}
              >
                {label}
              </Chip>
            );
          })}
        </Group>

        <Group title="Verb" hint="separable or not">
          {LAB_VERB_LIST.map((verb) => (
            <Chip
              key={verb.id}
              active={state.verbId === verb.id}
              title={verb.translation}
              onClick={() => onChange({ verbId: verb.id })}
            >
              {verb.separablePrefix ? (
                <>
                  <span className="underline decoration-2 underline-offset-2">{verb.separablePrefix}</span>
                  {verb.infinitiveBody}
                </>
              ) : (
                verb.infinitive
              )}
            </Chip>
          ))}
        </Group>

        <Group title="Negation" hint="">
          <Chip active={state.niet} onClick={() => onChange({ niet: !state.niet })}>
            niet
          </Chip>
        </Group>
      </div>
    </div>
  );
};
