import { getMarkdownForPath } from '../src/lib/markdownContent.ts';

export default function handler(req: any, res: any) {
  const reqPath = typeof req.query?.path === 'string' ? `/${req.query.path}` : (req.url?.split('?')[0] || '/');
  const page = getMarkdownForPath(reqPath);
  const is404 = page.title.startsWith('404');

  res.setHeader('Content-Type', 'text/markdown; charset=utf-8');
  res.setHeader('Vary', 'Accept, Accept-Encoding');
  res.setHeader('Cache-Control', 'public, max-age=3600, stale-while-revalidate=86400');

  if (typeof res.status === 'function') {
    res.status(is404 ? 404 : 200).send(page.markdown);
  } else {
    res.statusCode = is404 ? 404 : 200;
    res.end(page.markdown);
  }
}
