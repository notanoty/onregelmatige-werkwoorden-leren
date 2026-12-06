import type { Role, Slot } from '@/lib/word-order/types';

export const ROLE_CLASS: Record<Role, string> = {
  subject: 'bg-sky-200 text-foreground',
  finite: 'bg-rose-400 text-foreground',
  verbEnd: 'bg-rose-200 text-foreground',
  prefix: 'bg-amber-300 text-foreground',
  particle: 'bg-amber-100 text-foreground',
  object: 'bg-emerald-200 text-foreground',
  time: 'bg-violet-200 text-foreground',
  trigger: 'bg-foreground text-background',
  niet: 'bg-zinc-300 text-foreground',
  context: 'border-dashed bg-transparent text-muted-foreground',
};

export const ROLE_LABELS: ReadonlyArray<{ role: Role; label: string }> = [
  { role: 'trigger', label: 'Trigger word' },
  { role: 'subject', label: 'Subject' },
  { role: 'finite', label: 'Finite verb' },
  { role: 'verbEnd', label: 'Other verb parts' },
  { role: 'prefix', label: 'Prefix / ge-' },
  { role: 'particle', label: 'te' },
  { role: 'time', label: 'Time' },
  { role: 'object', label: 'Object' },
  { role: 'niet', label: 'niet' },
  { role: 'context', label: 'Other clause' },
];

export const LANE_SLOTS: ReadonlyArray<{ slot: Exclude<Slot, 'context'>; title: string; dutch: string }> = [
  { slot: 'link', title: 'Position 0', dutch: 'en · maar · want · of' },
  { slot: 'voorveld', title: '1 · Front', dutch: 'voorveld' },
  { slot: 'linkerpool', title: '2 · Finite verb or conjunction', dutch: 'linkerpool' },
  { slot: 'middenveld', title: 'Middle', dutch: 'middenveld' },
  { slot: 'eindgroep', title: 'End', dutch: 'eindgroep' },
];
