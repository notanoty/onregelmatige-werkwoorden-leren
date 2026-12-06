import { WordsTable } from '@/components/words-table';
import { getIrregularVerbs } from '@/lib/db/irregularVerbsDb';

export default async function Words() {
  const verbs = getIrregularVerbs();

  return <WordsTable verbs={verbs} />;
}
