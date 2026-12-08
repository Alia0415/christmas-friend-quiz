import { copyFile, mkdir, readdir, readFile, writeFile } from 'node:fs/promises';

const assets = Object.fromEntries(await Promise.all(
  ['index.html', 'style.css', 'app.js', 'sfx.js', 'tree-card.js'].map(async (file) => [file, await readFile('public/' + file, 'utf8')])
));
assets['qrcode.mjs'] = await readFile(new URL(import.meta.resolve('qrcode-generator')), 'utf8');
for (const file of [
  'winter-tree.jpg', 'snow-village.jpg', 'invite-art.jpg', 'grain.png', 'silent-night.mp3',
  'oil-market.jpg', 'oil-tram.jpg', 'oil-rooftops.jpg', 'oil-bakery.jpg',
  'oil-tree.png', 'oil-gingerbread.png', 'oil-candycane.png', 'oil-wreath.png', 'oil-lantern.png',
]) {
  assets[file] = (await readFile('public/' + file)).toString('base64');
}
for (const [folder, extension] of [['oil-covers', '.jpg'], ['gift-wraps', '.jpg'], ['prizes', '.png']]) {
  for (const name of await readdir('public/' + folder)) {
    if (!name.endsWith(extension)) continue;
    const path = folder + '/' + name;
    assets[path] = (await readFile('public/' + path)).toString('base64');
  }
}
await mkdir('dist/server', { recursive: true });
await mkdir('dist/.openai', { recursive: true });
const server = await readFile('src/worker.js', 'utf8');
await writeFile('dist/server/index.js', 'const assets = ' + JSON.stringify(assets) + ';\n' + server);
await copyFile('.openai/hosting.json', 'dist/.openai/hosting.json');
