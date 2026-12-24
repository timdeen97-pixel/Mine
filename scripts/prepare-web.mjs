import { mkdir, cp, copyFile } from 'node:fs/promises';

await mkdir('www', { recursive: true });
await copyFile('index.html', 'www/index.html');
await cp('css', 'www/css', { recursive: true });
await cp('js', 'www/js', { recursive: true });
console.log('Web assets copied to www/');