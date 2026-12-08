import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';

const assets = Object.fromEntries(await Promise.all(
  ['index.html', 'style.css', 'app.js', 'sfx.js', 'tree-card.js'].map(async (file) => [file, await readFile('public/' + file, 'utf8')])
));
assets['qrcode.mjs'] = await readFile(new URL(import.meta.resolve('qrcode-generator')), 'utf8');
for (const file of ['winter-tree.jpg', 'snow-village.jpg', 'invite-art.jpg', 'grain.png', 'silent-night.mp3']) {
  assets[file] = (await readFile('public/' + file)).toString('base64');
}
await mkdir('dist/server', { recursive: true });
await mkdir('dist/.openai', { recursive: true });
const server = await readFile('src/worker.js', 'utf8');
await writeFile('dist/server/index.js', 'const assets = ' + JSON.stringify(assets) + ';\n' + server);
await copyFile('.openai/hosting.json', 'dist/.openai/hosting.json');
