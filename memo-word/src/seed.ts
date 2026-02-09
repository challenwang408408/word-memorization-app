import { v4 as uuidv4 } from 'uuid';
import { db } from './db';
import { defaultFSRSParams } from './services/fsrs';
import type { Profile, Word } from './types';

export const seedDatabase = async () => {
  const existingProfiles = await db.profiles.count();
  if (existingProfiles > 0) return;

  const adultProfile: Profile = {
    id: uuidv4(),
    name: 'Default Adult',
    type: 'adult',
    fsrsParams: defaultFSRSParams,
    createdAt: Date.now(),
  };

  const childProfile: Profile = {
    id: uuidv4(),
    name: 'Default Child',
    type: 'child',
    fsrsParams: defaultFSRSParams,
    createdAt: Date.now(),
  };

  await db.profiles.bulkAdd([adultProfile, childProfile]);

  const demoWords: Word[] = [
    {
      id: uuidv4(),
      spelling: 'ephemeral',
      phonetic: '/əˈfem(ə)rəl/',
      definitions: [
        { pos: 'adj.', cn: '短暂的；瞬息的', en: 'Lasting for a very short time.' }
      ],
      examples: [
        { en: 'Fashions are ephemeral, changing with every season.', cn: '时尚是短暂的，每一季都在变化。' }
      ],
      tags: ['demo', 'hard']
    },
    {
      id: uuidv4(),
      spelling: 'serendipity',
      phonetic: '/ˌserənˈdipədē/',
      definitions: [
        { pos: 'n.', cn: '意外发现珍奇事物的本领；机缘凑巧', en: 'The occurrence and development of events by chance in a happy or beneficial way.' }
      ],
      examples: [
        { en: 'It was only through pure serendipity that we met.', cn: '我们相遇纯属机缘巧合。' }
      ],
      tags: ['demo', 'pleasant']
    },
    {
      id: uuidv4(),
      spelling: 'apple',
      phonetic: '/ˈapəl/',
      definitions: [
        { pos: 'n.', cn: '苹果', en: 'A round fruit with red or green skin and a whitish inside.' }
      ],
      examples: [
        { en: 'I ate an apple for breakfast.', cn: '我早餐吃了一个苹果。' }
      ],
      tags: ['demo', 'basic']
    }
  ];

  await db.words.bulkAdd(demoWords);

  console.log('Database seeded successfully');
};
