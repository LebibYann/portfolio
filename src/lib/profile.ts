/**
 * /profile.md and /llms.txt, built from the same data files as the pages.
 * They say nothing the site does not say.
 */
import { about } from '../data/about.ts';
import { education, jobs } from '../data/experience.ts';
import { otherRepos, projects } from '../data/projects.ts';
import { person } from '../data/site.ts';
import { skills } from '../data/skills.ts';
import { formatPeriod } from '../i18n/format.ts';
import { HOME, type Lang } from '../i18n/lang.ts';
import { ui } from '../i18n/ui.ts';
import { hasCv } from './cv.ts';

export const PROFILE: Readonly<Record<Lang, string>> = { fr: '/profile.md', en: '/en/profile.md' };

const T = {
  links: { fr: 'Liens', en: 'Links' },
  site: { fr: 'Site', en: 'Website' },
  email: { fr: 'E-mail', en: 'Email' },
  cv: { fr: 'CV (PDF)', en: 'Résumé (PDF)' },
  team: { fr: 'Ce qu’a fait l’équipe', en: 'What the team did' },
  code: { fr: 'Code', en: 'Code' },
  sober: { fr: 'Choix sobre', en: 'Lean choice' },
} as const;

const absolute = (path: string, site: URL): string => new URL(path, site).href;
const colon = (lang: Lang): string => (lang === 'fr' ? ' :' : ':');

export function profileMarkdown(lang: Lang, site: URL): string {
  const p = ui.project;
  const c = colon(lang);
  const out: string[] = [];
  const line = (text = '') => out.push(text);

  line(`# ${person.name}`);
  line();
  line(`${person.role[lang]}. ${person.status[lang]}.`);
  line();
  line(person.pitch[lang]);
  line();
  line(`## ${T.links[lang]}`);
  line();
  line(`- ${T.site[lang]}${c} ${absolute(HOME[lang], site)}`);
  line(`- ${T.email[lang]}${c} ${person.email}`);
  line(`- GitHub${c} ${person.github}`);
  line(`- LinkedIn${c} ${person.linkedin}`);
  if (hasCv()) line(`- ${T.cv[lang]}${c} ${absolute(person.cvPath, site)}`);
  line();

  line(`## ${ui.nav.experience[lang]}`);
  for (const job of jobs) {
    line();
    line(`### ${job.role[lang]}, ${job.company[lang]}`);
    line();
    line(`${formatPeriod(job.start, job.end, lang)} · ${job.place[lang]}`);
    if (job.mission) {
      line();
      line(job.mission[lang]);
    }
    line();
    for (const item of job.highlights[lang]) line(`- ${item}`);
  }
  line();
  line(education[lang]);
  line();

  line(`## ${ui.nav.projects[lang]}`);
  for (const project of projects) {
    line();
    line(`### ${project.title[lang]}`);
    line();
    line(project.summary[lang]);
    line();
    line(`- ${p.frame[lang]}${c} ${project.frame[lang]}`);
    if (project.team) line(`- ${p.team[lang]}${c} ${project.team[lang]}`);
    line(`- ${p.period[lang]}${c} ${project.period[lang]}`);
    line(`- ${p.stack[lang]}${c} ${project.stack.join(', ')}`);
    line(`- ${T.code[lang]}${c} ${project.codeUrl}`);
    for (const link of project.otherLinks ?? []) line(`- ${link.label[lang]}${c} ${link.href}`);
    if (project.demoUrl) line(`- ${p.demo[lang]}${c} ${project.demoUrl}`);
    if (project.videoUrl) line(`- ${p.video[lang]}${c} ${project.videoUrl}`);
    line();
    line(`#### ${p.role[lang]}`);
    line();
    for (const item of project.role[lang]) line(`- ${item}`);
    if (project.note) {
      line();
      line(project.note[lang]);
    }
    if (project.sober) {
      line();
      line(`${T.sober[lang]}${c} ${project.sober[lang]}`);
    }
  }
  line();
  line(`${p.otherRepos[lang]}${c}`);
  line();
  for (const repo of otherRepos) line(`- ${repo.name} (${repo.what[lang]})${c} ${repo.href}`);
  line();

  line(`## ${ui.nav.skills[lang]}`);
  line();
  for (const group of skills) line(`- ${group.name[lang]}${c} ${group.items[lang].join(', ')}`);
  line();

  line(`## ${ui.nav.about[lang]}`);
  for (const paragraph of about[lang]) {
    line();
    line(paragraph);
  }
  line();
  return out.join('\n');
}

export function llmsText(site: URL): string {
  const out = [
    `# ${person.name}`,
    '',
    `> Portfolio of ${person.name}, ${person.role.en}. ${person.pitch.en}`,
    '',
    'The site is in French, with an English version. Its content is also available as Markdown.',
    '',
    '## Profile',
    '',
    `- [Profile in English](${absolute(PROFILE.en, site)}): experience, projects with my exact role, skills, links`,
    `- [Profil en français](${absolute(PROFILE.fr, site)}): the same content in French`,
  ];
  if (hasCv()) out.push(`- [Résumé (PDF)](${absolute(person.cvPath, site)})`);
  out.push(
    '',
    '## Links',
    '',
    `- [Website, French](${absolute(HOME.fr, site)})`,
    `- [Website, English](${absolute(HOME.en, site)})`,
    `- [GitHub](${person.github})`,
    `- [LinkedIn](${person.linkedin})`,
    `- Email: ${person.email}`,
    '',
  );
  return out.join('\n');
}
