import { type InferPageType, loader } from 'fumadocs-core/source';
import { lucideIconsPlugin } from 'fumadocs-core/source/plugins/lucide-icons';
import { defineDocs } from 'fumadocs-mdx/macro';

const docs = defineDocs({
  dir: 'content/docs',
  docs: { lastModified: true },
});

// See https://fumadocs.dev/docs/headless/source-api for more info
export const source = loader({
  baseUrl: '/',
  source: docs.toFumadocsSource(),
  plugins: [lucideIconsPlugin()],
});

// Fumadocs 已編碼中文路徑，Next.js 產生靜態頁面時會再編碼一次。
export function getStaticSlugs(page: InferPageType<typeof source>) {
  return page.slugs.map(decodeURIComponent);
}

export function getPageImage(page: InferPageType<typeof source>) {
  return {
    segments: [...getStaticSlugs(page), 'image.png'],
    url: `/og/docs/${[...page.slugs, 'image.png'].join('/')}`,
  };
}

export async function getLLMText(page: InferPageType<typeof source>) {
  const processed = await page.data.getText('processed');

  return `# ${page.data.title}

${processed}`;
}
