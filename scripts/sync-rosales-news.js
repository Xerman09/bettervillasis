const fs = require('fs');
const https = require('https');
const path = require('path');

const RSS_URL =
  'https://news.google.com/rss/search?q=%22Villasis%2C+Pangasinan%22+OR+%22Villasis+Pangasinan%22&hl=en-PH&gl=PH&ceid=PH:en';

function decodeEntities(str) {
  return String(str || '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'");
}

function stripCdata(str) {
  return String(str || '').replace(/^<!\[CDATA\[([\s\S]*?)\]\]>$/, '$1').trim();
}

https.get(
  RSS_URL,
  { headers: { 'User-Agent': 'BetterVillasis-NewsSync/1.0' } },
  (res) => {
    let xml = '';
    res.on('data', (c) => (xml += c));
    res.on('end', () => {
      if (res.statusCode !== 200) {
        console.error('HTTP', res.statusCode);
        process.exit(1);
      }
      const items = [];
      const itemRe = /<item>([\s\S]*?)<\/item>/g;
      let m;
      while ((m = itemRe.exec(xml)) !== null) {
        const block = m[1];
        const titleRaw = (block.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || '';
        const link = ((block.match(/<link>([\s\S]*?)<\/link>/) || [])[1] || '').trim();
        const pubDate = ((block.match(/<pubDate>([\s\S]*?)<\/pubDate>/) || [])[1] || '').trim();
        const sourceRaw = (block.match(/<source[^>]*>([\s\S]*?)<\/source>/) || [])[1] || 'Google News';

        let title = decodeEntities(stripCdata(titleRaw));
        const source = decodeEntities(stripCdata(sourceRaw));
        // Strip trailing " - SourceName" from Google News title
        const suffix = ` - ${source}`;
        if (title.endsWith(suffix)) {
          title = title.slice(0, -suffix.length).trim();
        }
        const dt = pubDate ? new Date(pubDate) : null;
        const isoDate = dt && !Number.isNaN(dt.getTime()) ? dt.toISOString().slice(0, 10) : '';

        if (title && link) {
          items.push({ title, source, url: link, pubDate: isoDate || pubDate });
        }
      }

      // Sort newest first, keep top 12
      items.sort((a, b) => String(b.pubDate).localeCompare(String(a.pubDate)));
      const top = items.slice(0, 12);
      const out = {
        query: 'Villasis, Pangasinan',
        fetchedAt: new Date().toISOString(),
        headlines: top,
      };
      fs.writeFileSync(path.join(process.cwd(), 'data', 'news-headlines.json'), JSON.stringify(out, null, 2), 'utf8');
      console.log('Saved data/news-headlines.json:', top.length, 'items');
      top.slice(0, 6).forEach((x) => console.log(`- [${x.source}] ${x.title} (${x.pubDate})`));
    });
  }
).on('error', (e) => {
  console.error(e);
  process.exit(1);
});
