import rawPrompts from '../../spagersodratranor/tixforsuplifer';

export type PromptCategory = 'Acting' | 'Debate' | 'Pronounce';

export type PromptEntry = {
  id: string;
  category: PromptCategory;
  title: string;
  text: string;
};

export const promptFeed: PromptEntry[] = rawPrompts as PromptEntry[];

export const promptCategoryMeta: Record<PromptCategory, { label: string; blurb: string }> = {
  Acting: { label: 'Acting', blurb: 'Texts for emotional delivery and intonation' },
  Debate: { label: 'Debate', blurb: 'Speeches for confident, persuasive delivery' },
  Pronounce: { label: 'Pronounce', blurb: 'Complex texts for diction training' },
};

export const promptByCategory = (cat: PromptCategory) =>
  promptFeed.filter((p) => p.category === cat);
