'use client';

import { useMemo, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { LabControls } from '@/components/word-order/lab-controls';
import { ActiveRules, RulesReference } from '@/components/word-order/rule-panels';
import { RoleLegend, SentenceStage } from '@/components/word-order/sentence-stage';
import { SlotLane } from '@/components/word-order/slot-lane';
import { Button } from '@/components/ui/button';
import { applyPartial, buildSentence, DEFAULT_LAB_STATE } from '@/lib/word-order/build';
import type { LabState } from '@/lib/word-order/types';
import { LAB_VERBS } from '@/lib/word-order/verbs';

const CARD_CLASS =
  'flex flex-col gap-5 rounded-2xl border-2 border-foreground bg-card p-5 shadow-[6px_6px_0_0_var(--foreground)] sm:p-6';

/** Interactive word-order playground: one base sentence, many triggers. */
export const WordOrderLab = () => {
  const [state, setState] = useState<LabState>(DEFAULT_LAB_STATE);
  const sentence = useMemo(() => buildSentence(state), [state]);
  const stageRef = useRef<HTMLElement>(null);
  const verb = LAB_VERBS[state.verbId];

  const update = (patch: Partial<LabState>) => setState((current) => applyPartial(current, patch));

  const tryExample = (example: Partial<LabState>) => {
    update(example);
    stageRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const isDefault = JSON.stringify(state) === JSON.stringify(DEFAULT_LAB_STATE);

  return (
    <div className="flex flex-col gap-10">
      <section ref={stageRef} className={`${CARD_CLASS} scroll-mt-6`}>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex flex-col gap-1">
            <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Base sentence
            </span>
            <p className="text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">
                Anna {verb.present3sg} vanavond haar moeder{verb.separablePrefix ? ` ${verb.separablePrefix}` : ''}.
              </span>{' '}
              · {verb.sentenceTranslation}
            </p>
          </div>
          <Button
            variant="secondary"
            className="h-auto border-2 border-foreground px-3 py-1.5 font-semibold"
            disabled={isDefault}
            onClick={() => setState(DEFAULT_LAB_STATE)}
          >
            <RotateCcw className="size-4" />
            Reset
          </Button>
        </div>

        <SentenceStage tokens={sentence.tokens} />
        <RoleLegend />
        <SlotLane tokens={sentence.tokens} />
      </section>

      <section className="grid gap-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <div className={CARD_CLASS}>
          <h2 className="text-2xl font-bold text-foreground">Change the sentence</h2>
          <LabControls state={state} onChange={update} />
        </div>
        <div className="flex flex-col gap-4 lg:sticky lg:top-6 lg:self-start">
          <h2 className="text-2xl font-bold text-foreground">Why it looks like this</h2>
          <ActiveRules ruleIds={sentence.ruleIds} alternative={sentence.alternative} />
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <h2 className="text-2xl font-bold text-foreground">Every word-order rule</h2>
          <p className="text-muted-foreground">
            All the things that move Dutch words around. Rules active in the sentence above are
            highlighted. Press “Try it” to see one in action.
          </p>
        </div>
        <RulesReference activeRuleIds={sentence.ruleIds} onTry={tryExample} />
      </section>
    </div>
  );
};
