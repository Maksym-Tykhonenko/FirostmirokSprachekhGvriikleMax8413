import rawArticles from '../../spagersodratranor/uflrblg';

export type ArticleEntry = {
  id: string;
  title: string;
  text: string;
  tag: string;
  readMinutes: number;
};

const enrich = (raw: any, index: number): ArticleEntry => {
  const words = (raw.text as string).split(/\s+/).filter(Boolean).length;
  const readMinutes = Math.max(3, Math.round(words / 180));
  const tags = ['Theatre', 'Rhetoric', 'History', 'Voice', 'Debate', 'Diction', 'Practice'];
  return {
    id: raw.id,
    title: raw.title,
    text: raw.text,
    tag: tags[index % tags.length],
    readMinutes,
  };
};

export const articleFeed: ArticleEntry[] = (rawArticles as any[]).map(enrich);
