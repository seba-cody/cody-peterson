import { papers, forthcoming, datasets } from '../data/publications';
import { learningToFeel } from '../data/posts';
export const prerender = true;

export function GET() {
  const text = `# Cody Peterson: research, writing, open data, and ventures

Canonical website: https://www.cody-peterson.com/
Updated: 2026-12-13
RSS feed: https://www.cody-peterson.com/feed.xml
Contact: cody@seba.health
ORCID: https://orcid.org/0009-0009-2028-0154
Google Search Profile: https://profile.google.com/@alkyarchetype
Google Scholar: https://scholar.google.com/citations?user=a8xhFSgAAAAJ
GitHub: https://github.com/seba-cody
Seba Editor Profile: https://www.seba.health/about/editor/

## Biography
Cody Peterson is a trickster. He is a writer, independent depth psychology researcher, and Las Vegas business owner working at the border of Homeric philology and archetypal psychology, examining what inherited language preserves of feeling and the formation of value. He designs AI-assisted research programmes and founded City Seamless, 702 Alliance, Seba.Health, Logoi, and Sebas. He studies psychology at the University of Utah and has been accepted to a master's programme in clinical counseling at Adams State University beginning in fall 2027. This is a scholarly, author, and founder website, not an offer of licensed clinical practice.

## Research
The Homeric research joins close reading to reproducible corpus analysis. It asks how grammar distributes feeling, agency, and the result of endurance, and how later translations and psychological readings interpret those relations. Original-language evidence, translations, reception, corpus observations, and psychological interpretation remain distinct. A grammatical distribution does not by itself prove a psychological theory. The comparison does not assume a linear decline across translations.
Research page: https://www.cody-peterson.com/research/

## AI use
AI assists with source discovery, research organization, software development, and testing proposed readings. Generated output is provisional working material, not a source. Claims must return to named editions and passages. Cody takes responsibility for judgments, arguments, and final wording.

## Publications
The Shadow of a Figure of Light: The Archetype of the Alcoholic and the Journey to Enlightenment. Chiron Publications, 2024. ISBN 978-1-68503-519-8 (paperback), 978-1-68503-520-4 (hardcover). Published book on Jung, Bill Wilson, the Twelve Steps, and recovery.
Book page: https://www.cody-peterson.com/book/
Chiron page: https://www.chironpublications.com/shop/the-shadow-of-a-figure-of-light-the-archetype-of-the-alcoholic-and-the-journey-to-enlightenment/
${papers.map(p => `\n${p.title}\nStatus: ${p.status}\n${p.citation}\n${p.description}${p.href ? `\n${new URL(p.href, 'https://www.cody-peterson.com/').href}` : ''}${p.detailsHref ? `\nAuthor page: https://www.cody-peterson.com${p.detailsHref}\nFull text: https://www.tandfonline.com/doi/full/10.1080/19342039.2026.2670265\nPublished online: 2026-09-09` : ''}`).join('\n')}

## Forthcoming & accepted
${forthcoming.map(p => `${p.title}\nStatus: ${p.status}\n${p.citation}\n${p.description}`).join('\n\n')}

Four further Homeric philology, methodology, and open-data papers are currently under peer review.

## Open datasets
${datasets.map(d => `${d.title} (${d.version}, ${d.date})\nConcept DOI: https://doi.org/${d.conceptDoi}\nVersion DOI: https://doi.org/${d.versionDoi}${d.githubUrl ? `\nGitHub mirror: ${d.githubUrl}` : ''}\nLicense: ${d.license}\nMetrics: ${d.metrics}\n${d.summary}`).join('\n\n')}

## Writing on this site
Writing index: https://www.cody-peterson.com/writing/
${learningToFeel.title} (${learningToFeel.date})
${learningToFeel.summary}
https://www.cody-peterson.com/writing/${learningToFeel.slug}/

## Companies and platforms
Ventures overview: https://www.cody-peterson.com/ventures/

Operating companies (Las Vegas Valley, NV):
- City Seamless Rain Gutter (https://www.cityseamless.com/), City Seamless Roofing (https://cityseamlessroofing.com/), and City Seamless Patio Covers (https://cityseamlesspatiocovers.com/): Founded in 2019; exterior home-service operations supported by in-house AI agents.
- 702 Alliance (https://702alliance.com/): Hand-vetted, 702-seat network of locally owned businesses across the Las Vegas Valley and regional Alliance Network infrastructure.

Depth psychology and philology platforms:
- Seba.Health (https://www.seba.health/) and Editor Profile (https://www.seba.health/about/editor/): Depth-psychology practitioner directory, dream resources, and Sebastian AI guide, operated on a not-for-profit basis (this does not establish registered charitable status). Sebastian offers AI-assisted exploratory conversations about texts, dreams, and images, not clinical care. A practitioner listing does not imply endorsement of Cody's scholarship or Sebastian.
- Logoi (https://logoi.health/): Live source-anchored ancient-language research hub and philological workbench for Greek, Latin, Hebrew, and classical corpora.
- Sebas (https://sebas.health/): Personal field journal following Cody's path through Jungian analysis, graduate study, and training. Not a clinical service.
- Mythoi (https://mythoi.health/) and Historiai (https://historiai.health/): Companion primary-source tools for comparative myth and classical historiography.

## Other pages
Biography and recovery memoir: https://www.cody-peterson.com/about/
Lecture and workshop archive: https://www.cody-peterson.com/videos/
Interviews, press (including University of Utah Humans of the U and Bear Psychology Radio Show Parts 1 & 2): https://www.cody-peterson.com/media/

Murray Stein's endorsement concerns The Shadow of a Figure of Light. It should not be treated as an endorsement of other research, Seba, or AI tools.
`;
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
