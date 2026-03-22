import rabbitAppleEat from '@/assets/rabbit-apple-eat.png';
import rabbitApplePeel from '@/assets/rabbit-apple-peel.png';
import rabbitAppleSpit from '@/assets/rabbit-apple-spit.png';
import rabbitAppleGrind from '@/assets/rabbit-apple-grind.png';
import { WordItem, SentenceLink } from '@/lib/cardStore';

export const sampleWords: WordItem[] = [
  { id: 'subj-rabbit', category: 'subject', text: '토끼가', imageUrl: rabbitAppleEat },
  { id: 'obj-apple', category: 'object', text: '사과를', imageUrl: rabbitAppleEat },
  { id: 'verb-eat', category: 'verb', text: '먹어요', imageUrl: rabbitAppleEat },
  { id: 'verb-peel', category: 'verb', text: '깎아요', imageUrl: rabbitApplePeel },
  { id: 'verb-spit', category: 'verb', text: '뱉어요', imageUrl: rabbitAppleSpit },
  { id: 'verb-grind', category: 'verb', text: '갈아요', imageUrl: rabbitAppleGrind },
];

export const sampleLinks: SentenceLink[] = [
  { subjectId: 'subj-rabbit', objectId: 'obj-apple', verbId: 'verb-eat' },
  { subjectId: 'subj-rabbit', objectId: 'obj-apple', verbId: 'verb-peel' },
  { subjectId: 'subj-rabbit', objectId: 'obj-apple', verbId: 'verb-spit' },
  { subjectId: 'subj-rabbit', objectId: 'obj-apple', verbId: 'verb-grind' },
];
