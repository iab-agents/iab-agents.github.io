// Keep the author's source link in the catalog and resolve the reader-facing full text here.
export default function paperFullTextUrl(href) {
  if (!href) return undefined;
  const url = new URL(href);
  if (url.hostname === 'openreview.net' && url.pathname === '/forum') {
    const id = url.searchParams.get('id');
    if (id) return `https://openreview.net/pdf?${new URLSearchParams({ id })}`;
  }
  if (/(^|\.)arxiv\.org$/i.test(url.hostname) && url.pathname.startsWith('/abs/')) {
    url.pathname = url.pathname.replace('/abs/', '/pdf/');
    return url.href;
  }
  if (url.hostname === 'github.com' && url.pathname.includes('/blob/') && url.pathname.endsWith('.pdf')) {
    url.searchParams.set('raw', 'true');
    return url.href;
  }
  return href;
}
