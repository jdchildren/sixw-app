import rabbitSheepPlay from '@/assets/rabbit-sheep-play.png';
import rabbitBearPlay from '@/assets/rabbit-bear-play.png';
import rabbitFoxPlay from '@/assets/rabbit-fox-play.png';
import bearFoxPlay from '@/assets/bear-fox-play.png';
import sheepBearPlay from '@/assets/sheep-bear-play.png';
import foxSheepPlay from '@/assets/fox-sheep-play.png';
import rabbitBearTalk from '@/assets/rabbit-bear-talk.png';
import rabbitSheepTalk from '@/assets/rabbit-sheep-talk.png';
import rabbitFoxTalk from '@/assets/rabbit-fox-talk.png';
import foxRabbitTalk from '@/assets/fox-rabbit-talk.png';
import bearRabbitTalk from '@/assets/bear-rabbit-talk.png';
import bearFoxTalk from '@/assets/bear-fox-talk.png';
import sheepRabbitTalk from '@/assets/sheep-rabbit-talk.png';
import bearSheepTalk from '@/assets/bear-sheep-talk.png';
import sheepBearTalk from '@/assets/sheep-bear-talk.png';
import sheepFoxTalk from '@/assets/sheep-fox-talk.png';
import foxBearTalk from '@/assets/fox-bear-talk.png';
import foxSheepTalk from '@/assets/fox-sheep-talk.png';
import rabbitBearFight from '@/assets/rabbit-bear-fight.png';
import rabbitSheepFight from '@/assets/rabbit-sheep-fight.png';
import rabbitFoxFight from '@/assets/rabbit-fox-fight.png';
import sheepBearFight from '@/assets/sheep-bear-fight.png';
import sheepFoxFight from '@/assets/sheep-fox-fight.png';
import bearSheepFight from '@/assets/bear-sheep-fight.png';
import bearFoxFight from '@/assets/bear-fox-fight.png';
import rabbitBearLean from '@/assets/rabbit-bear-lean.png';
import rabbitSheepLean from '@/assets/rabbit-sheep-lean.png';
import rabbitFoxLean from '@/assets/rabbit-fox-lean.png';
import foxSheepLean from '@/assets/fox-sheep-lean.png';
import foxBearLean from '@/assets/fox-bear-lean.png';
import foxRabbitLean from '@/assets/fox-rabbit-lean.png';
import sheepBearLean from '@/assets/sheep-bear-lean.png';
import sheepRabbitLean from '@/assets/sheep-rabbit-lean.png';
import sheepFoxLean from '@/assets/sheep-fox-lean.png';
import bearSheepLean from '@/assets/bear-sheep-lean.png';
import bearFoxLean from '@/assets/bear-fox-lean.png';
import bearRabbitLean from '@/assets/bear-rabbit-lean.png';
import rabbitBearGive from '@/assets/rabbit-bear-give.png';
import rabbitFoxGive from '@/assets/rabbit-fox-give.png';
import rabbitSheepGive from '@/assets/rabbit-sheep-give.png';
import bearRabbitGive from '@/assets/bear-rabbit-give.png';
import bearSheepGive from '@/assets/bear-sheep-give.png';
import bearFoxGive from '@/assets/bear-fox-give.png';
import foxSheepGive from '@/assets/fox-sheep-give.png';
import foxBearGive from '@/assets/fox-bear-give.png';
import foxRabbitGive from '@/assets/fox-rabbit-give.png';
import sheepBearGive from '@/assets/sheep-bear-give.png';
import sheepFoxGive from '@/assets/sheep-fox-give.png';
import sheepRabbitGive from '@/assets/sheep-rabbit-give.png';
import { WordItem, SentenceLink } from '@/lib/cardStore';

export const personWords: WordItem[] = [
  { id: 'subj-rabbit', category: 'subject', text: '토끼가' },
  { id: 'subj-bear', category: 'subject', text: '곰이' },
  { id: 'subj-sheep', category: 'subject', text: '양이' },
  { id: 'subj-fox', category: 'subject', text: '여우가' },
  { id: 'obj-rabbit', category: 'object', text: '토끼랑' },
  { id: 'obj-bear', category: 'object', text: '곰이랑' },
  { id: 'obj-sheep', category: 'object', text: '양이랑' },
  { id: 'obj-fox', category: 'object', text: '여우랑' },
  { id: 'obj-rabbit-ege', category: 'object', text: '토끼에게' },
  { id: 'obj-bear-ege', category: 'object', text: '곰에게' },
  { id: 'obj-sheep-ege', category: 'object', text: '양에게' },
  { id: 'obj-fox-ege', category: 'object', text: '여우에게' },
  { id: 'verb-like', category: 'verb', text: '좋아해요' },
  { id: 'verb-push', category: 'verb', text: '밀어요' },
  { id: 'verb-dislike', category: 'verb', text: '싫어해요' },
  { id: 'verb-call', category: 'verb', text: '불러요' },
  { id: 'verb-play', category: 'verb', text: '놀아요' },
  { id: 'verb-talk', category: 'verb', text: '말해요' },
  { id: 'verb-fight', category: 'verb', text: '싸워요' },
  { id: 'verb-lean', category: 'verb', text: '기대요' },
  { id: 'verb-give', category: 'verb', text: '줘요' },
];

export const personLinks: SentenceLink[] = [
  { subjectId: 'subj-rabbit', objectId: 'obj-sheep', verbId: 'verb-play', imageUrl: rabbitSheepPlay },
  { subjectId: 'subj-sheep', objectId: 'obj-rabbit', verbId: 'verb-play', imageUrl: rabbitSheepPlay },
  { subjectId: 'subj-bear', objectId: 'obj-rabbit', verbId: 'verb-play', imageUrl: rabbitBearPlay },
  { subjectId: 'subj-rabbit', objectId: 'obj-bear', verbId: 'verb-play', imageUrl: rabbitBearPlay },
  { subjectId: 'subj-rabbit', objectId: 'obj-fox', verbId: 'verb-play', imageUrl: rabbitFoxPlay },
  { subjectId: 'subj-fox', objectId: 'obj-rabbit', verbId: 'verb-play', imageUrl: rabbitFoxPlay },
  { subjectId: 'subj-bear', objectId: 'obj-fox', verbId: 'verb-play', imageUrl: bearFoxPlay },
  { subjectId: 'subj-fox', objectId: 'obj-bear', verbId: 'verb-play', imageUrl: bearFoxPlay },
  { subjectId: 'subj-sheep', objectId: 'obj-bear', verbId: 'verb-play', imageUrl: sheepBearPlay },
  { subjectId: 'subj-bear', objectId: 'obj-sheep', verbId: 'verb-play', imageUrl: sheepBearPlay },
  { subjectId: 'subj-fox', objectId: 'obj-sheep', verbId: 'verb-play', imageUrl: foxSheepPlay },
  { subjectId: 'subj-sheep', objectId: 'obj-fox', verbId: 'verb-play', imageUrl: foxSheepPlay },
  { subjectId: 'subj-rabbit', objectId: 'obj-bear-ege', verbId: 'verb-talk', imageUrl: rabbitBearTalk },
  { subjectId: 'subj-rabbit', objectId: 'obj-sheep-ege', verbId: 'verb-talk', imageUrl: rabbitSheepTalk },
  { subjectId: 'subj-rabbit', objectId: 'obj-fox-ege', verbId: 'verb-talk', imageUrl: rabbitFoxTalk },
  { subjectId: 'subj-fox', objectId: 'obj-rabbit-ege', verbId: 'verb-talk', imageUrl: foxRabbitTalk },
  { subjectId: 'subj-bear', objectId: 'obj-rabbit-ege', verbId: 'verb-talk', imageUrl: bearRabbitTalk },
  { subjectId: 'subj-bear', objectId: 'obj-fox-ege', verbId: 'verb-talk', imageUrl: bearFoxTalk },
  { subjectId: 'subj-sheep', objectId: 'obj-rabbit-ege', verbId: 'verb-talk', imageUrl: sheepRabbitTalk },
  { subjectId: 'subj-bear', objectId: 'obj-sheep-ege', verbId: 'verb-talk', imageUrl: bearSheepTalk },
  { subjectId: 'subj-fox', objectId: 'obj-bear-ege', verbId: 'verb-talk', imageUrl: foxBearTalk },
  { subjectId: 'subj-fox', objectId: 'obj-sheep-ege', verbId: 'verb-talk', imageUrl: foxSheepTalk },
  { subjectId: 'subj-sheep', objectId: 'obj-bear-ege', verbId: 'verb-talk', imageUrl: sheepBearTalk },
  { subjectId: 'subj-sheep', objectId: 'obj-fox-ege', verbId: 'verb-talk', imageUrl: sheepFoxTalk },
  { subjectId: 'subj-rabbit', objectId: 'obj-bear', verbId: 'verb-fight', imageUrl: rabbitBearFight },
  { subjectId: 'subj-bear', objectId: 'obj-rabbit', verbId: 'verb-fight', imageUrl: rabbitBearFight },
  { subjectId: 'subj-rabbit', objectId: 'obj-sheep', verbId: 'verb-fight', imageUrl: rabbitSheepFight },
  { subjectId: 'subj-sheep', objectId: 'obj-rabbit', verbId: 'verb-fight', imageUrl: rabbitSheepFight },
  { subjectId: 'subj-rabbit', objectId: 'obj-fox', verbId: 'verb-fight', imageUrl: rabbitFoxFight },
  { subjectId: 'subj-fox', objectId: 'obj-rabbit', verbId: 'verb-fight', imageUrl: rabbitFoxFight },
  { subjectId: 'subj-sheep', objectId: 'obj-bear', verbId: 'verb-fight', imageUrl: sheepBearFight },
  { subjectId: 'subj-bear', objectId: 'obj-sheep', verbId: 'verb-fight', imageUrl: bearSheepFight },
  { subjectId: 'subj-sheep', objectId: 'obj-fox', verbId: 'verb-fight', imageUrl: sheepFoxFight },
  { subjectId: 'subj-fox', objectId: 'obj-sheep', verbId: 'verb-fight', imageUrl: sheepFoxFight },
  { subjectId: 'subj-bear', objectId: 'obj-fox', verbId: 'verb-fight', imageUrl: bearFoxFight },
  { subjectId: 'subj-fox', objectId: 'obj-bear', verbId: 'verb-fight', imageUrl: bearFoxFight },
  { subjectId: 'subj-rabbit', objectId: 'obj-bear-ege', verbId: 'verb-lean', imageUrl: rabbitBearLean },
  { subjectId: 'subj-rabbit', objectId: 'obj-sheep-ege', verbId: 'verb-lean', imageUrl: rabbitSheepLean },
  { subjectId: 'subj-rabbit', objectId: 'obj-fox-ege', verbId: 'verb-lean', imageUrl: rabbitFoxLean },
  { subjectId: 'subj-fox', objectId: 'obj-sheep-ege', verbId: 'verb-lean', imageUrl: foxSheepLean },
  { subjectId: 'subj-fox', objectId: 'obj-bear-ege', verbId: 'verb-lean', imageUrl: foxBearLean },
  { subjectId: 'subj-fox', objectId: 'obj-rabbit-ege', verbId: 'verb-lean', imageUrl: foxRabbitLean },
  { subjectId: 'subj-sheep', objectId: 'obj-bear-ege', verbId: 'verb-lean', imageUrl: sheepBearLean },
  { subjectId: 'subj-sheep', objectId: 'obj-rabbit-ege', verbId: 'verb-lean', imageUrl: sheepRabbitLean },
  { subjectId: 'subj-sheep', objectId: 'obj-fox-ege', verbId: 'verb-lean', imageUrl: sheepFoxLean },
  { subjectId: 'subj-bear', objectId: 'obj-sheep-ege', verbId: 'verb-lean', imageUrl: bearSheepLean },
  { subjectId: 'subj-bear', objectId: 'obj-fox-ege', verbId: 'verb-lean', imageUrl: bearFoxLean },
  { subjectId: 'subj-bear', objectId: 'obj-rabbit-ege', verbId: 'verb-lean', imageUrl: bearRabbitLean },
  { subjectId: 'subj-rabbit', objectId: 'obj-bear-ege', verbId: 'verb-give', imageUrl: rabbitBearGive },
  { subjectId: 'subj-rabbit', objectId: 'obj-fox-ege', verbId: 'verb-give', imageUrl: rabbitFoxGive },
  { subjectId: 'subj-rabbit', objectId: 'obj-sheep-ege', verbId: 'verb-give', imageUrl: rabbitSheepGive },
  { subjectId: 'subj-bear', objectId: 'obj-rabbit-ege', verbId: 'verb-give', imageUrl: bearRabbitGive },
  { subjectId: 'subj-bear', objectId: 'obj-sheep-ege', verbId: 'verb-give', imageUrl: bearSheepGive },
  { subjectId: 'subj-bear', objectId: 'obj-fox-ege', verbId: 'verb-give', imageUrl: bearFoxGive },
  { subjectId: 'subj-fox', objectId: 'obj-sheep-ege', verbId: 'verb-give', imageUrl: foxSheepGive },
  { subjectId: 'subj-fox', objectId: 'obj-bear-ege', verbId: 'verb-give', imageUrl: foxBearGive },
  { subjectId: 'subj-fox', objectId: 'obj-rabbit-ege', verbId: 'verb-give', imageUrl: foxRabbitGive },
  { subjectId: 'subj-sheep', objectId: 'obj-bear-ege', verbId: 'verb-give', imageUrl: sheepBearGive },
  { subjectId: 'subj-sheep', objectId: 'obj-fox-ege', verbId: 'verb-give', imageUrl: sheepFoxGive },
  { subjectId: 'subj-sheep', objectId: 'obj-rabbit-ege', verbId: 'verb-give', imageUrl: sheepRabbitGive },
];
