import fs from 'node:fs';
import path from 'node:path';
import { marked } from 'marked';

export type LegalSlug = 'terms' | 'privacy' | 'complaints' | 'underage';

/** Footer order and labels follow the Figma footer ("Legal and safety"). */
export const LEGAL_LINKS: { slug: LegalSlug; label: string; title: string }[] = [
  { slug: 'terms', label: 'Terms of Service', title: 'Terms of Service' },
  { slug: 'privacy', label: 'Privacy Policy', title: 'Privacy Policy' },
  { slug: 'complaints', label: 'Complaint Policy', title: 'Complaints Policy' },
  { slug: 'underage', label: 'Underage Policy', title: 'Underage Policy' },
];

/** Reads content/legal/<slug>.md at build time and renders it to HTML. */
export function legalHtml(slug: LegalSlug): string {
  const file = path.join(process.cwd(), 'content', 'legal', `${slug}.md`);
  const source = fs.readFileSync(file, 'utf8');
  return marked.parse(source, { async: false, gfm: true }) as string;
}

export function legalTitle(slug: LegalSlug): string {
  return LEGAL_LINKS.find((l) => l.slug === slug)!.title;
}
