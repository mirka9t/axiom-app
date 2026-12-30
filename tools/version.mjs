// node tools/version.mjs — raises the version number in js/files.js and index.html.
// Run it after changing any file, before publishing, so that every visitor gets the new version at once.
import fs from 'node:fs';
const root = new URL('..', import.meta.url), at = f => new URL(f, root);
let files = fs.readFileSync(at('js/files.js'), 'utf8'), page = fs.readFileSync(at('index.html'), 'utf8');
const old = /v:"(\d+)"/.exec(files)[1], next = String(+old + 1);
fs.writeFileSync(at('js/files.js'), files.replace(`v:"${old}"`, `v:"${next}"`));
fs.writeFileSync(at('index.html'), page.replaceAll(`?v=${old}`, `?v=${next}`));
console.log(`version ${old} -> ${next}`);
