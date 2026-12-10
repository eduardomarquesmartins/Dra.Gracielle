const { chromium } = require('playwright-core');
const { existsSync, readFileSync, renameSync, rmSync, writeFileSync } = require('node:fs');
const path = require('node:path');

const siteFile = path.join(__dirname, '..', 'index.html');
const profileUrl = 'https://www.instagram.com/dra.gracielisari/';
const browserPaths = [
  process.env.INSTAGRAM_BROWSER_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/usr/bin/chromium',
  '/usr/bin/google-chrome',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
].filter(Boolean);

async function main() {
  const executablePath = browserPaths.find(existsSync);
  if (!executablePath) throw new Error('Navegador não encontrado. Defina INSTAGRAM_BROWSER_PATH com o caminho do Chrome ou Chromium.');

  const browser = await chromium.launch({ executablePath, headless: true });
  let posts;
  try {
    const page = await browser.newPage({ locale: 'en-US' });
    await page.goto(profileUrl, { waitUntil: 'domcontentloaded', timeout: 30000 });
    await page.locator('a[href*="/p/"], a[href*="/reel/"]').first().waitFor({ timeout: 15000 });
    posts = await page.locator('a[href*="/p/"], a[href*="/reel/"]').evaluateAll(links =>
      links.map(link => ({
        href: link.getAttribute('href'),
        description: link.querySelector('img')?.getAttribute('alt') || ''
      }))
    );
  } finally {
    await browser.close();
  }

  const selected = new Map();
  for (const post of posts) {
    const match = post.href?.match(/^\/(?:[\w.]+\/)?(p|reel)\/([\w-]+)\/?$/);
    const date = post.description.match(/\bon\s+([A-Za-z]+\s+\d{1,2},\s+\d{4})\b/);
    if (!match || !date) continue;
    const timestamp = Date.parse(date[1] + ' UTC');
    if (!Number.isFinite(timestamp)) continue;
    selected.set(match[2], { url: `https://www.instagram.com/${match[1]}/${match[2]}/`, timestamp });
  }

  const latest = [...selected.values()].sort((a, b) => b.timestamp - a.timestamp).slice(0, 6);
  if (latest.length !== 6) {
    throw new Error(`Foram encontradas ${latest.length} publicações com data. Os conteúdos anteriores foram preservados.`);
  }

  const cards = latest.map(({ url }) => `          <article class="instagram-post">
            <blockquote class="instagram-media" data-instgrm-permalink="${url}" data-instgrm-version="14">
              <a href="${url}" target="_blank" rel="noopener noreferrer">Ver publicação no Instagram</a>
            </blockquote>
            <a class="instagram-fallback" href="${url}" target="_blank" rel="noopener noreferrer">Abrir publicação no Instagram →</a>
          </article>`).join('\n');

  const html = readFileSync(siteFile, 'utf8');
  const marker = /<!-- instagram-posts:start -->[\s\S]*?<!-- instagram-posts:end -->/;
  if ((html.match(/<!-- instagram-posts:start -->/g) || []).length !== 1 || !marker.test(html)) {
    throw new Error('Não foi possível localizar a seção de publicações. O site foi preservado.');
  }

  const updated = html.replace(marker, `<!-- instagram-posts:start -->\n${cards}\n        <!-- instagram-posts:end -->`);
  const temporary = siteFile + '.instagram.tmp';
  try {
    writeFileSync(temporary, updated, 'utf8');
    renameSync(temporary, siteFile);
  } finally {
    rmSync(temporary, { force: true });
  }
  console.log('Publicações atualizadas:');
  latest.forEach(post => console.log(post.url));
}

main().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
