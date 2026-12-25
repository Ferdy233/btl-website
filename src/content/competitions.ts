export type Competition = {
  /** e.g. "World Robot Olympiad" */
  name: string;
  /** Where and when, e.g. "Accra, Ghana · November 2026" */
  when?: string;
  /** What learners do in it, one or two sentences */
  text: string;
  /** Results or awards, e.g. "Two teams reached the national final" */
  result?: string;
  /** A photo in /public/images, e.g. "/images/competitions/wro-2026.webp" */
  image?: string;
};

/**
 * The international competitions BTL prepares learners for, newest first.
 * TODO: the client to supply names, dates, results and photos. While this list is empty,
 * the Competitions page shows a "details coming soon" note instead.
 */
export const competitions: Competition[] = [];
