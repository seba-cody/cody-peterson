// Public bibliography and open datasets.
// Keep under-review manuscript titles and blind-review journals out of this file.

export interface PaperEntry {
  title: string;
  status: string;
  citation: string;
  description: string;
  href?: string;
  detailsHref?: string;
}

export interface DatasetEntry {
  title: string;
  version: string;
  date: string;
  conceptDoi: string;
  versionDoi: string;
  license: string;
  summary: string;
  metrics: string;
  githubUrl?: string;
}

export const papers: PaperEntry[] = [
  {
    title: 'The Iron Thūmos and the Empty Vessel',
    status: 'Published · 2026 · Open access',
    citation: 'Jung Journal: Culture & Psyche, 20(3), 103–117',
    description:
      'A Homeric response to Jung’s Answer to Job, following the relation between endurance, feeling, and the images through which we understand the soul.',
    href: 'https://doi.org/10.1080/19342039.2026.2670265',
    detailsHref: '/iron-thumos/',
  },
  {
    title: 'Taming Wild Beasts',
    status: 'Published · 2025',
    citation: 'Jung Journal: Culture & Psyche, 19(2), 235–239',
    description:
      'Active imagination, dreams, and the anima: a personal inquiry into the archetype of the Alcoholic and the alchemical images of recovery.',
    href: 'https://doi.org/10.1080/19342039.2025.2487105',
  },
];

export const forthcoming: PaperEntry[] = [
  {
    title: 'Alas, the Gods Aren’t Real: An Earthly Quest and the Discovery of Value',
    status: 'Accepted · Forthcoming',
    citation: 'Journal of Applied Arts & Health, 18(1) (Intellect Books)',
    description:
      'An art-based research essay tracing thirty years through religion, addiction, and Alcoholics Anonymous to the mortal ground of feeling and value in Homer.',
  },
  {
    title: 'Emptying or Bypass? Kenosis, Gethsemane, and the Value of a Grieving Soul',
    status: 'Accepted presentation · March 19–21, 2027',
    citation: 'American Academy of Religion (AAR) Western Region · Graduate Theological Union, Berkeley',
    description:
      'Brings Homeric endurance grammar into dialogue with Philippians 2 and Gethsemane to draw a working line between spiritual kenosis and spiritual bypass.',
  },
];

export const datasets: DatasetEntry[] = [
  {
    title: 'Homeric Soul-Organ Relations',
    version: 'v1.3.1',
    date: '9 December 2026',
    conceptDoi: '10.5281/zenodo.21756761',
    versionDoi: '10.5281/zenodo.25031717',
    license: 'CC BY 4.0 (authored material); upstream corpus files retain CC BY-SA',
    metrics: '106 tables · 4,514 CTS-anchored rows · 1,070 governed adjudications · 58 verified counts',
    summary:
      'Verse-anchored token-level census of the lexical families, formulae, and constructions surrounding the seven Homeric nouns for the organs of inner life (θυμός, κραδίη, φρήν, κῆρ, ἦτορ, νόος, πραπίδες) across the Iliad and Odyssey, shipped with an offline HTML reader and zero-dependency verification suite.',
    githubUrl: 'https://github.com/seba-cody/homeric-soul-organ-relations',
  },
  {
    title: 'Claim-and-Error Ledger for an AI-Assisted Homeric Research Programme',
    version: 'v1.0.0',
    date: '27 November 2026',
    conceptDoi: '10.5281/zenodo.24596949',
    versionDoi: '10.5281/zenodo.24596950',
    license: 'CC BY 4.0',
    metrics: 'Open audit trail · hypotheses tested, errors logged, upstream corrections preserved',
    summary:
      'A public verification ledger recording AI-assisted philological claims, broken hypotheses, upstream corpus corrections, and reproducible checks across the Homeric research programme.',
  },
];
