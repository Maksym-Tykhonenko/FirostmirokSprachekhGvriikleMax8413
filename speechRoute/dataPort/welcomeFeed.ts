export type WelcomeSlide = {
  tag: string;
  title: string;
  text: string;
  background: number;
};

export const welcomeFeed: WelcomeSlide[] = [
  {
    tag: 'WELCOME',
    title: 'The Voice of England Awaits You',
    text: 'Explore places, stories, and practical tools connected with British speaking traditions and public performance.',
    background: require('../../gorpesechimgidu/palkceobnigsamro/gosnbrn1.png'),
  },
  {
    tag: 'THEATRE',
    title: 'Stages That Shaped Language',
    text: 'Discover theatres, debating halls, and historic venues that helped form public speech culture.',
    background: require('../../gorpesechimgidu/palkceobnigsamro/gosnbrn2.png'),
  },
  {
    tag: 'RHETORIC',
    title: 'Where Argument Becomes an Art',
    text: 'Browse places connected with debate, rhetoric, diction, and confident communication.',
    background: require('../../gorpesechimgidu/palkceobnigsamro/gosnbrn3.png'),
  },
  {
    tag: 'HISTORY',
    title: 'Words That Changed the World',
    text: 'Read short articles and facts about speeches, voice, history, and performance.',
    background: require('../../gorpesechimgidu/palkceobnigsamro/gosnbrn4.png'),
  },
  {
    tag: 'BEGIN',
    title: 'Your Journey Starts Now',
    text: 'Practice reading aloud, use the teleprompter, save places, and build your own speaking routine.',
    background: require('../../gorpesechimgidu/palkceobnigsamro/gosnbrn5.png'),
  },
];
