import type { AnswerField, LanguageCode, VerbLevel, VerbListKind } from '@/lib/types';

export const LANGUAGE_OPTIONS: ReadonlyArray<{ code: LanguageCode; label: string }> = [
  { code: 'en', label: 'English' },
  { code: 'ru', label: 'Russian' },
];

export const LANGUAGE_LABELS = Object.fromEntries(
  LANGUAGE_OPTIONS.map((option) => [option.code, option.label])
) as Record<LanguageCode, string>;

export const VERB_LIST_OPTIONS: ReadonlyArray<{ value: VerbListKind; label: string }> = [
  { value: 'irregular', label: 'Irregular verbs' },
  { value: 'common', label: 'Most common verbs' },
];

export const VERB_LEVEL_OPTIONS: ReadonlyArray<{ value: VerbLevel; label: string; hint: string }> = [
  { value: 'easy', label: 'Easy', hint: 'A1 · everyday basics' },
  { value: 'medium', label: 'Medium', hint: 'A2 · daily life' },
  { value: 'hard', label: 'Hard', hint: 'B1 · prefixed & abstract' },
];

export const ANSWER_FIELDS: readonly AnswerField[] = [
  'infinitive',
  'pastSingular',
  'pastPlural',
  'pastParticiple',
  'auxiliary',
];

export const ANSWER_FIELD_LABELS: Record<AnswerField, string> = {
  infinitive: 'Infinitive',
  pastSingular: 'Past singular',
  pastPlural: 'Past plural',
  pastParticiple: 'Past participle',
  auxiliary: 'Auxiliary verb',
};

export const ROUTES = {
  home: '/',
  learn: '/learn',
  test: '/learn/test',
  words: '/words',
  review: '/learn/review',
  stats: '/stats',
} as const;
