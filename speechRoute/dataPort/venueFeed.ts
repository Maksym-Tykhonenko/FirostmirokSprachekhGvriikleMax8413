import rawVenues from '../../spagersodratranor/miscya';

export type VenueCategory = 'Speakers' | 'Theatre' | 'Rhetoric';

export type VenueEntry = {
  id: string;
  category: VenueCategory;
  title: string;
  coordinates: { lat: number; lng: number };
  text: string;
  image: number;
  subtitle: string;
};

const subtitleByCategory: Record<VenueCategory, string> = {
  Speakers: 'A storied venue shaping the British speaking voice',
  Theatre: 'A historic stage rooted in English diction and craft',
  Rhetoric: 'A landmark of debate, argument, and persuasion',
};

const subtitleOverrides: Record<string, string> = {
  'rhetoric-4': "London's legendary open-air oratory stage since 1872",
  'rhetoric-1': "The world's most prestigious debating society since 1823",
  'rhetoric-5': 'Historic legal advocacy training ground since the 14th century',
  'speakers-1': 'Shakespeare’s open-air theatre of voice and verse',
  'speakers-2': 'Concert hall famed for crystal-clear acoustics',
  'speakers-4': 'Home of British broadcasting and pristine diction',
};

export const venueFeed: VenueEntry[] = (rawVenues as any[]).map((v) => ({
  id: v.id,
  category: v.category as VenueCategory,
  title: v.title,
  coordinates: v.coordinates,
  text: v.text,
  image: v.image,
  subtitle: subtitleOverrides[v.id] ?? subtitleByCategory[v.category as VenueCategory],
}));

export const venueCategories: { key: 'All' | VenueCategory; label: string }[] = [
  { key: 'All', label: 'All locations' },
  { key: 'Speakers', label: 'Speakers' },
  { key: 'Theatre', label: 'Theatre' },
  { key: 'Rhetoric', label: 'Rhetoric' },
];

export const findVenue = (id: string | null | undefined): VenueEntry | null => {
  if (!id) return null;
  return venueFeed.find((v) => v.id === id) ?? null;
};
