// Takes the Play Store screenshots (1080 x 1920) and the feature graphic (1024 x 500) into store/.
// Run from the repository folder:  node tools/store-shots.js
// Everything shown is made up: artists, covers, lyrics and radio stations are drawn or written here.
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), OUT = process.env.OUT || path.join(ROOT, 'store');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json' };
const server = http.createServer((q, r) => {
  const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html'));
  if (!f.startsWith(ROOT) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r);
});

const ALBUMS = [
  ['The Lanterns', 'Morning Glass', 2024, 'Indie', 'sun', ['Morning Glass', 'Paper Harbour', 'Slow Arrows', 'Window Seat']],
  ['Marlow Bay', 'Coastlines', 2023, 'Folk', 'waves', ['Salt Road', 'Coastlines', 'Lighthouse Keeper', 'Driftwood Choir']],
  ['Ada Moreno', 'Low Tide Radio', 2025, 'Pop', 'dunes', ['Kite Weather', 'Low Tide Radio', 'Peach Sky', 'Two Left Shoes']],
  ['Quiet Motors', 'Neon Orchard', 2022, 'Electronic', 'grid', ['Neon Orchard', 'Night Drive Home', 'Soft Machinery', 'Afterglow']],
  ['Sable & Finch', 'Winter Triangle', 2024, 'Folk', 'stars', ['Winter Triangle', 'Starling Song', 'Cold Hands', 'North Window']],
  ['Juniper Vale', 'Field Notes', 2021, 'Country', 'hills', ['Field Notes', 'Gravel & Honey', 'Barn Light', 'Long Way Round']],
  ['Copper Parade', 'Brass Season', 2025, 'Jazz', 'rings', ['Brass Season', 'Umbrella Dance', 'Blue Kettle', 'Corner Table']],
  ['Hollow Pines', 'Tall Shadows', 2020, 'Rock', 'pines', ['Tall Shadows', 'Fire Tower', 'Echo Valley', 'Last Match']],
];
const LYRICS = ['There’s a light on the water', 'And the kettle’s on low', 'You were humming in the hallway', 'Something only we know', 'Hold the morning up like glass', 'Let the colours all come through', 'Every road I ever wandered', 'Was a long way back to you', 'So hold the morning up like glass', 'And I’ll hold it up with you'];
const STATIONS = [['Harbour FM', 'pop,hits'], ['Radio Clover', 'folk,country'], ['Night Owl Jazz', 'jazz'], ['Westwind 98', 'rock,alternative'], ['Talk of the Town', 'news,talk'], ['Golden Hour Oldies', 'oldies,60s'], ['Pulse Dance', 'dance'], ['The Quiet Hour', 'classical'], ['Attic Records Radio', 'indie'], ['Sunday Session', 'traditional']];
const PAL = ['#ff7a59', '#2f8fb3', '#8a5cf6', '#d9774b', '#1fa38a', '#e0b431', '#b3305c', '#3d6bff', '#5f7f3a', '#8c4a6e'];

// Runs in the page: fills the app's database with the demo library.
async function seed({ ALBUMS, LYRICS }) {
  const db = await new Promise((res, rej) => { const r = indexedDB.open('cadence', 1); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
  const put = (s, v, k) => new Promise((res, rej) => { const q = db.transaction(s, 'readwrite').objectStore(s).put(v, k); q.onsuccess = res; q.onerror = () => rej(q.error); });
  let sd = 7; const rnd = () => (sd = (sd * 48271) % 2147483647) / 2147483647;
  const cover = kind => {
    const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d');
    const sky = (...cs) => { const l = g.createLinearGradient(0, 0, 0, 512); cs.forEach((x, i) => l.addColorStop(i / (cs.length - 1), x)); g.fillStyle = l; g.fillRect(0, 0, 512, 512); };
    const disc = (x, y, r, col) => { g.fillStyle = col; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
    const ridge = (y, a, f, ph, col) => { g.fillStyle = col; g.beginPath(); g.moveTo(0, 512); for (let x = 0; x <= 512; x += 4) g.lineTo(x, y + a * Math.sin(x / f + ph)); g.lineTo(512, 512); g.fill(); };
    if (kind === 'sun') { sky('#f4a259', '#b86b6b', '#3b2a55'); disc(256, 165, 85, '#fbdc9a'); ridge(300, 28, 90, 0, '#6b4468'); ridge(360, 34, 70, 2, '#43305c'); ridge(430, 24, 110, 4, '#231b3f'); }
    if (kind === 'waves') { sky('#1f7a9c', '#0b2545'); disc(380, 120, 60, '#e9dfb9'); g.lineWidth = 4; for (let k = 0; k < 11; k++) { g.strokeStyle = `rgba(233,241,247,${0.75 - k * 0.05})`; g.beginPath(); for (let x = 0; x <= 512; x += 4) g.lineTo(x, 260 + k * 24 + 14 * Math.sin(x / 48 + k * 0.8)); g.stroke(); } }
    if (kind === 'dunes') { sky('#f7b267', '#f4845f', '#c9184a'); disc(150, 170, 62, '#fff1c9'); ridge(330, 50, 120, 1, '#a4133c'); ridge(400, 36, 90, 3, '#6d0f35'); }
    if (kind === 'grid') { sky('#12103a', '#3a1c71', '#ff5f8f'); disc(256, 235, 100, '#ffd166'); g.fillStyle = '#12103a'; g.fillRect(0, 300, 512, 212); g.strokeStyle = '#ff5f8f'; g.lineWidth = 3; for (let i = -10; i <= 10; i++) { g.beginPath(); g.moveTo(256 + i * 26, 300); g.lineTo(256 + i * 120, 512); g.stroke(); } for (const y of [302, 322, 352, 395, 452]) { g.beginPath(); g.moveTo(0, y); g.lineTo(512, y); g.stroke(); } }
    if (kind === 'stars') { sky('#0b1437', '#274690', '#8fb8de'); for (let i = 0; i < 90; i++) disc(rnd() * 512, rnd() * 400, 1 + rnd() * 2.5, '#fff'); g.strokeStyle = '#fff'; g.lineWidth = 4; g.beginPath(); g.moveTo(256, 90); g.lineTo(390, 300); g.lineTo(120, 270); g.closePath(); g.stroke(); disc(256, 90, 12, '#fff'); disc(390, 300, 12, '#fff'); disc(120, 270, 12, '#fff'); ridge(450, 16, 60, 0, '#0b1437'); }
    if (kind === 'hills') { sky('#bfe3d0', '#f3e9c6'); disc(370, 130, 50, '#f2a65a'); ridge(280, 40, 130, 0.5, '#8fb996'); ridge(350, 36, 100, 2.5, '#5a8f69'); ridge(430, 26, 140, 4, '#2f5d50'); }
    if (kind === 'rings') { sky('#0f4c5c', '#0f4c5c'); for (const [r, col] of [[230, '#e36414'], [185, '#0f4c5c'], [150, '#fb8b24'], [105, '#0f4c5c'], [70, '#f6e7cb']]) disc(256, 256, r, col); }
    if (kind === 'pines') { sky('#e8d5b7', '#c97b63', '#5b2a3c'); disc(256, 190, 78, '#f7ead0'); for (let row = 0; row < 2; row++) for (let i = 0; i < 9; i++) { const x = i * 64 + row * 32 - 20, h = 170 + rnd() * 90 - row * 20; g.fillStyle = row ? '#1b1724' : '#40223a'; g.beginPath(); g.moveTo(x, 512); g.lineTo(x + 38, 512 - h); g.lineTo(x + 76, 512); g.fill(); } }
    return new Promise(r => c.toBlob(r, 'image/jpeg', 0.92));
  };
  // A simple chord pattern, so the player animations have something real to follow.
  const wav = secs => {
    const sr = 8000, n = sr * secs, b = new Uint8Array(44 + n), v = new DataView(b.buffer);
    const s4 = (o, s) => { for (let i = 0; i < 4; i++) b[o + i] = s.charCodeAt(i); };
    s4(0, 'RIFF'); v.setUint32(4, 36 + n, true); s4(8, 'WAVE'); s4(12, 'fmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, sr, true); v.setUint32(28, sr, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true); s4(36, 'data'); v.setUint32(40, n, true);
    for (let i = 0; i < n; i++) { const t = i / sr, beat = Math.exp(-6 * (t % 0.5)); let x = 0; for (const f of [110, 220, 277, 330, 660, 990, 1480, 2200, 3100]) x += Math.sin(6.283 * f * t) / 9; b[44 + i] = 128 + 60 * (x * (0.4 + 0.6 * beat) + (Math.random() - 0.5) * 0.25 * beat); }
    return new Blob([b], { type: 'audio/wav' });
  };
  const norm = s => s.toLowerCase(), now = Date.now(), day = 864e5, tracks = [], file = wav(178);
  let i = 0;
  for (const [ai, [artist, album, year, genre, art, songs]] of ALBUMS.entries()) {
    const albumKey = `${norm(artist)}::${norm(album)}`;
    await put('art', await cover(art), albumKey);
    for (const [k, title] of songs.entries()) {
      const t = { id: `demo${i}`, title, artist, albumArtist: '', album, albumKey, artId: albumKey, year, trackNo: k + 1, discNo: null, genre, duration: 178 + Math.round(rnd() * 60), fileName: `${title}.wav`, size: 5e6 + i, linked: false, folderId: null, path: null, addedAt: now - (40 + ai) * day, liked: k === 0 ? now - ai * day : 0, plays: 30 - ai * 3 - k * 2, lastPlayed: now - day, rating: k === 0 ? 5 : 0 };
      if (i === 0) t.duration = 178;
      await put('files', file, t.id); await put('tracks', t); tracks.push(t); i++;
    }
  }
  const y0 = new Date(new Date().getFullYear(), 0, 3).getTime(), hist = [];
  for (let n = 0; n < 900; n++) { const a = Math.min(7, Math.floor(-Math.log(1 - rnd()) * 2.4)), t = tracks[a * 4 + Math.min(3, Math.floor(-Math.log(1 - rnd()) * 1.3))]; hist.push({ a: y0 + rnd() * (now - y0 - day), i: t.id, t: t.title, r: t.artist, d: t.duration, k: 'song' }); }
  await put('kv', hist.sort((a, b) => a.a - b.a), 'hist');
  const pick = (...n) => n.map(x => `demo${x}`);
  await put('playlists', { id: 'pl1', name: 'Sunday morning', trackIds: pick(0, 4, 9, 16, 20, 26, 6), createdAt: now - 9 * day });
  await put('playlists', { id: 'pl2', name: 'Road trip', trackIds: pick(28, 13, 21, 8), createdAt: now - 8 * day });
  await put('playlists', { id: 'pl3', name: 'Focus', trackIds: pick(12, 24, 17), createdAt: now - 7 * day });
  const stamp = s => `[${String(Math.floor(s / 60)).padStart(2, '0')}:${(s % 60).toFixed(2).padStart(5, '0')}]`;
  await put('kv', { plain: LYRICS.join('\n'), synced: LYRICS.map((l, n) => `${stamp(50 + n * 5)} ${l}`).join('\n'), dur: 178, pick: true }, 'lyr:demo0');
}

(async () => {
  await new Promise(r => server.listen(0, r)); const base = `http://localhost:${server.address().port}/`;
  const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
  // a time zone where it is evening right now, for "Good evening"
  const off = ((19 - new Date().getUTCHours() + 36) % 24) - 12, timezoneId = off ? `Etc/GMT${off > 0 ? '-' : '+'}${Math.abs(off)}` : 'Etc/GMT';
  const ctx = await b.newContext({ viewport: { width: 405, height: 720 }, deviceScaleFactor: 1080 / 405, isMobile: true, hasTouch: true, locale: 'en-IE', timezoneId, serviceWorkers: 'block' });
  const p = await ctx.newPage(), errs = []; p.on('pageerror', e => errs.push(e.message));
  await ctx.route('**/*', r => {
    const u = r.request().url();
    if (u.includes('news.json')) return r.fulfill({ json: {} });
    if (u.startsWith(base) || /^(blob|data):/.test(u)) return r.continue();
    const headers = { 'access-control-allow-origin': '*' };
    if (u.includes('/json/stations/search')) return r.fulfill({ headers, json: STATIONS.map(([name, tags], i) => ({ stationuuid: `demo-${i}`, name, country: 'Ireland', tags, hls: 0, url_resolved: `https://radio.invalid/${i}`, favicon: `https://radio.invalid/${i}.svg` })) });
    if (u.includes('/json/countries')) return r.fulfill({ headers, json: [{ iso_3166_1: 'IE', name: 'Ireland', stationcount: STATIONS.length }] });
    const m = /radio\.invalid\/(\d+)\.svg/.exec(u);
    if (m) return r.fulfill({ headers, contentType: 'image/svg+xml', body: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><rect width="96" height="96" fill="${PAL[m[1]]}"/><text x="48" y="62" font-family="Arial" font-weight="700" font-size="40" fill="#fff" text-anchor="middle">${STATIONS[m[1]][0].replace(/^(The|Radio) /, '')[0]}</text></svg>` });
    return r.abort();
  });
  await ctx.addInitScript(() => { localStorage.setItem('cadence-launch', 'off'); localStorage.setItem('cadence-tour', 'done'); });
  const wait = ms => p.waitForTimeout(ms), go = async h => { await p.evaluate(x => { location.hash = x; }, h); await wait(900); };
  const shot = async n => { await p.evaluate(() => document.querySelector('#toast').classList.remove('show')); await wait(300); await p.screenshot({ path: path.join(OUT, n) }); console.log(n); };
  await p.goto(base); await wait(1200); await p.evaluate(seed, { ALBUMS, LYRICS }); await p.reload(); await wait(1800);

  await go('#/playlist/pl1'); await p.locator('.tracklist .row').first().click(); await wait(800);
  await p.locator('#p-title').click(); await wait(700);
  const seek = f => p.evaluate(f => { const s = document.querySelector('.np-seek .seek'); s.value = f * 1000; s.dispatchEvent(new Event('input', { bubbles: true })); s.dispatchEvent(new Event('change', { bubbles: true })); }, f);
  await seek(0.392); await wait(1500); await shot('2-now-playing.png');
  await p.click('#np [data-act="kara-open"]'); await wait(1800); await shot('3-karaoke.png');
  await p.evaluate(() => { document.querySelector('#kara [data-act="kara-close"]')?.click(); }); await wait(400);
  await p.evaluate(() => { if (!document.querySelector('#np').hidden) document.querySelector('#np header [data-act="close-np"]').click(); }); await wait(500);
  await go('#/home'); await wait(800); await shot('1-home.png');
  await go('#/playlists'); await wait(400); await shot('4-playlists.png');
  await go('#/library/albums'); await shot('5-library.png');
  await go('#/year'); await wait(800); await shot('6-year-in-music.png');
  await go('#/online/radio'); await wait(1200); await p.evaluate(() => { document.querySelector('#view').scrollTop = 330; }); await wait(400); await shot('7-radio.png');
  await go('#/settings');
  await p.evaluate(() => { const b = document.querySelector('[data-act="fx-toggle"]'); if (/Off/.test(b?.textContent)) b.click(); }); await wait(400);
  await p.evaluate(() => { const s = [...document.querySelectorAll('select')].find(x => [...x.options].some(o => o.textContent === 'Rock')); if (s) { s.value = [...s.options].find(o => o.textContent === 'Rock').value; s.dispatchEvent(new Event('input', { bubbles: true })); } }); await wait(600);
  await p.evaluate(() => [...document.querySelectorAll('h2')].find(h => h.textContent === 'Sound').closest('.settings-block').scrollIntoView({ block: 'start' })); await wait(500);
  await shot('8-equalizer.png');

  const f = await b.newPage({ viewport: { width: 1024, height: 500 } }); await f.goto(base + 'privacy.html');
  await f.setContent(`<base href="${base}"><style>@font-face{font-family:M;src:url(fonts/manrope-latin.woff2);font-weight:400 800}body{margin:0;width:1024px;height:500px;background:#0f1626;color:#e8edf7;font-family:M;position:relative;overflow:hidden}
    .w{position:absolute;left:0;right:0;bottom:0;height:150px;display:flex;align-items:flex-end;gap:7px;padding:0 8px}.w i{flex:1;border-radius:4px 4px 0 0}
    img{position:absolute;left:90px;top:98px;width:200px;border-radius:46px}div.t{position:absolute;left:336px;top:92px}h1{font-size:92px;font-weight:800;letter-spacing:-.03em;margin:0;line-height:1}p{font-size:32px;line-height:1.3;margin:16px 0 0;color:#c2cbdf;font-weight:500}</style>
    <img src="icons/icon-512.png"><div class="t"><h1>Seylumi</h1><p>Your music, offline.<br>Plus free radio and podcasts.</p></div>
    <div class="w">${Array.from({ length: 64 }, (_, i) => `<i style="height:${Math.round(22 + 105 * Math.abs(Math.sin(i * 0.42) * Math.cos(i * 0.17 + 0.4)))}px;background:${i < 26 ? '#ff7a59' : '#2a3550'}"></i>`).join('')}</div>`, { waitUntil: 'networkidle' });
  await f.evaluate(() => document.fonts.ready); await f.screenshot({ path: path.join(OUT, 'feature-graphic.png') }); console.log('feature-graphic.png');
  console.log('errors:', errs); await b.close(); server.close();
})().catch(e => { console.error(e); process.exit(1); });
