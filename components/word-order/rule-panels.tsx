'use client';

import { RULES, RULES_BY_ID } from '@/lib/word-order/rules';
import type { LabState, Rule, RuleId } from '@/lib/word-order/types';
import { cn } from '@/lib/utils';

const TriggerList = ({ triggers }: { triggers: readonly string[] }) =>
  triggers.length === 0 ? null : (
    <ul className="flex flex-wrap gap-1.5">
      {triggers.map((trigger) => (
        <li
          key={trigger}
          className="rounded-md border border-foreground/40 bg-background/60 px-1.5 py-0.5 font-mono text-xs"
        >
          {trigger}
        </li>
      ))}
    </ul>
  );

/** Explains why the sentence looks the way it does right now. */
export const ActiveRules = ({
  ruleIds,
  alternative,
}: {
  ruleIds: readonly RuleId[];
  alternative?: string;
}) => {
  const [primary, ...others] = ruleIds.map((id) => RULES_BY_ID[id]);
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-2 rounded-xl border-2 border-foreground bg-card p-4 shadow-[4px_4px_0_0_var(--foreground)]">
        <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Main rule</span>
        <h3 className="text-xl font-bold text-foreground">{primary.title}</h3>
        <p className="text-foreground">{primary.effect}</p>
        <TriggerList triggers={primary.triggers} />
        {alternative && (
          <p className="mt-1 text-sm text-muted-foreground">
            Also correct at the end of a bijzin: <span className="font-mono">{alternative}</span>
          </p>
        )}
      </div>
      {others.length > 0 && (
        <div className="flex flex-col gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
            Also at work
          </span>
          <ul className="flex flex-col gap-2">
            {others.map((rule) => (
              <li key={rule.id} className="rounded-lg border-2 border-foreground/70 bg-card/70 px-3 py-2 text-sm">
                <span className="font-bold text-foreground">{rule.title}.</span>{' '}
                <span className="text-muted-foreground">{rule.effect}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

/** Every word-order rule, each with a button that shows it in the lab. */
export const RulesReference = ({
  activeRuleIds,
  onTry,
}: {
  activeRuleIds: readonly RuleId[];
  onTry: (example: Partial<LabState>) => void;
}) => (
  <ol className="grid gap-3 md:grid-cols-2">
    {RULES.map((rule: Rule, index) => {
      const active = activeRuleIds.includes(rule.id);
      return (
        <li
          key={rule.id}
          className={cn(
            'flex flex-col gap-2 rounded-xl border-2 border-foreground p-4',
            active ? 'bg-card shadow-[4px_4px_0_0_var(--foreground)]' : 'bg-card/50'
          )}
        >
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-bold text-foreground">
              <span className="mr-2 font-mono text-muted-foreground">{index + 1}.</span>
              {rule.title}
            </h3>
            {rule.example ? (
              <button
                type="button"
                onClick={() => onTry(rule.example!)}
                className="shrink-0 rounded-lg border-2 border-foreground bg-background px-2.5 py-1 text-xs font-bold transition-transform hover:scale-105 outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                {active ? 'Showing' : 'Try it'}
              </button>
            ) : (
              <span className="shrink-0 text-xs text-muted-foreground">reference</span>
            )}
          </div>
          <p className="text-sm text-muted-foreground">{rule.effect}</p>
          <TriggerList triggers={rule.triggers} />
        </li>
      );
    })}
  </ol>
);
