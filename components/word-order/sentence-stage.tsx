'use client';

import { AnimatePresence, LayoutGroup, motion } from 'motion/react';
import { ROLE_CLASS, ROLE_LABELS } from '@/components/word-order/role-styles';
import type { Token } from '@/lib/word-order/types';
import { cn } from '@/lib/utils';

const SPRING = { type: 'spring', stiffness: 380, damping: 32 } as const;

const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

/**
 * The sentence as colour-coded chips. Each chip is keyed by its token id, so
 * when the learner changes an option every word slides to its new position;
 * glued pieces (op|ge|beld) sit flush against each other.
 */
export const SentenceStage = ({ tokens }: { tokens: readonly Token[] }) => (
  <LayoutGroup id="stage">
    <p
      aria-live="polite"
      className="flex min-h-24 flex-wrap items-center gap-y-3 text-2xl font-semibold sm:text-3xl"
    >
      <AnimatePresence mode="popLayout" initial={false}>
        {tokens.map((token, index) => {
          const nextGlued = tokens[index + 1]?.glue === true;
          return (
            <motion.span
              key={token.id}
              layout
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.6 }}
              transition={SPRING}
              className={cn('inline-flex items-baseline', index > 0 && !token.glue && 'ml-2 sm:ml-3')}
            >
              <motion.span
                layout="position"
                className={cn(
                  'rounded-lg border-2 border-foreground px-2 py-1 leading-tight',
                  ROLE_CLASS[token.role],
                  token.glue && 'rounded-l-none border-l-0 pl-0.5',
                  nextGlued && 'rounded-r-none pr-0.5'
                )}
              >
                {index === 0 ? capitalize(token.text) : token.text}
              </motion.span>
              {token.suffix && <span className="ml-0.5 text-foreground">{token.suffix}</span>}
            </motion.span>
          );
        })}
      </AnimatePresence>
    </p>
  </LayoutGroup>
);

export const RoleLegend = () => (
  <ul className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-muted-foreground">
    {ROLE_LABELS.map(({ role, label }) => (
      <li key={role} className="flex items-center gap-1.5">
        <span className={cn('size-3.5 rounded-sm border-2 border-foreground', ROLE_CLASS[role])} />
        {label}
      </li>
    ))}
  </ul>
);
