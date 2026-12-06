import type { Metadata } from 'next';
import { PageShell } from '@/components/page-shell';
import { WordOrderLab } from '@/components/word-order/word-order-lab';

export const metadata: Metadata = {
  title: 'Word order · Onregelmatige Werkwoorden',
  description:
    'See how Dutch word order changes: inversion, bijzinnen, questions, separable verbs and more, on one sentence.',
};

export default function WordOrderPage() {
  return (
    <PageShell title="Word order" width="xl">
      <p className="-mt-2 max-w-3xl text-lg text-muted-foreground">
        One sentence, every rule. Click a word or construction below and watch how the verb, the
        subject and the separable prefix move.
      </p>
      <WordOrderLab />
    </PageShell>
  );
}
