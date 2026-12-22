// llms.txt: the site's pages with their descriptions, for AI search and assistants.
import { getCollection } from 'astro:content';

export async function GET({ site }: { site: URL }) {
  const pages = (await getCollection('docs')).sort((a, b) => a.id.localeCompare(b.id));
  const lines = [
    '# Lokxy',
    '',
    '> Open-source proxy for Loki: it fans each query out to many Loki backends and merges the results behind one endpoint.',
    '',
    '## Docs',
    '',
    ...pages.map((p) => `- [${p.data.title}](${new URL(`/${p.id}/`, site).href}): ${p.data.description}`),
    '',
    '## Source',
    '',
    '- [Repository](https://github.com/paulojmdias/lokxy): GPLv3 licensed Go proxy, container image and Helm chart.',
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
