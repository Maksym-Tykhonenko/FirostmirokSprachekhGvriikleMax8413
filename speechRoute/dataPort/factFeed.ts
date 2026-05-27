import rawFacts from '../../spagersodratranor/eplxrfartcs';

export type FactCategory = 'Voices' | 'Legends' | 'History';

export type FactEntry = {
  id: string;
  category: FactCategory;
  title: string;
  text: string;
};

export const factFeed: FactEntry[] = (rawFacts as any[]).map((f) => ({
  id: f.id,
  category: f.category as FactCategory,
  title: f.title,
  text: f.text,
}));

export const factCategories: { key: 'All' | FactCategory; label: string }[] = [
  { key: 'All', label: 'All' },
  { key: 'Voices', label: 'Voices' },
  { key: 'Legends', label: 'Legends' },
  { key: 'History', label: 'History' },
];
