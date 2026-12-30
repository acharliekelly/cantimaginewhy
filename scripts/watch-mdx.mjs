import { watch } from 'node:fs';
import { spawn } from 'node:child_process';
import { compileMdx } from './compile-mdx.mjs';

await compileMdx();

const child = spawn(process.argv[2], process.argv.slice(3), { stdio: 'inherit' });
let pending = Promise.resolve();
let timer;
const watchers = ['../src/editorial/examples/', '../src/views/About/'].map(path =>
  watch(new URL(path, import.meta.url), (_event, filename) => {
    if (filename && !filename.endsWith('.mdx')) return;
    clearTimeout(timer);
    timer = setTimeout(() => {
      pending = pending.then(() => compileMdx()).catch(error => console.error('MDX compilation failed:', error));
    }, 100);
  })
);

const stop = signal => {
  clearTimeout(timer);
  watchers.forEach(watcher => watcher.close());
  if (signal) child.kill(signal);
};
for (const signal of ['SIGINT', 'SIGTERM']) process.on(signal, () => stop(signal));
child.on('error', error => { console.error(error); stop(); process.exitCode = 1; });
child.on('exit', (code, signal) => { stop(); process.exitCode = code ?? (signal ? 1 : 0); });
