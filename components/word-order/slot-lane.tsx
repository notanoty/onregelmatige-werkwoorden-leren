'use client';

import { LayoutGroup, motion } from 'motion/react';
import { LANE_SLOTS, ROLE_CLASS } from '@/components/word-order/role-styles';
import type { Token } from '@/lib/word-order/types';
import { cn } from '@/lib/utils';

/**
 * The clause under study laid out in the Dutch "field" model: which word sits
 * in the front, which one holds 2nd place, and what is pushed to the end.
 */
export const SlotLane = ({ tokens }: { tokens: readonly Token[] }) => (
  <LayoutGroup id="lane">
    <div className="grid gap-2 sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)_minmax(0,1.1fr)_minmax(0,2fr)_minmax(0,1.4fr)]">
      {LANE_SLOTS.map(({ slot, title, dutch }) => {
        const inSlot = tokens.filter((token) => token.slot === slot);
        return (
          <div
            key={slot}
            className={cn(
              'flex min-h-24 flex-col gap-2 rounded-xl border-2 border-foreground p-2.5',
              inSlot.length > 0 ? 'bg-card' : 'bg-card/40'
            )}
          >
            <div className="flex flex-col">
              <span className="text-xs font-bold uppercase tracking-wider text-foreground">{title}</span>
              <span className="font-mono text-[11px] text-muted-foreground">{dutch}</span>
            </div>
            <div className="flex flex-wrap gap-1">
              {inSlot.map((token) => (
                <motion.span
                  key={token.id}
                  layoutId={`lane-${token.id}`}
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  className={cn(
                    'rounded-md border-2 border-foreground px-1.5 py-0.5 text-sm font-semibold',
                    ROLE_CLASS[token.role]
                  )}
                >
                  {token.text}
                </motion.span>
              ))}
              {inSlot.length === 0 && <span className="text-sm text-muted-foreground">—</span>}
            </div>
          </div>
        );
      })}
    </div>
  </LayoutGroup>
);
