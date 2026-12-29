import { compile } from '@mdx-js/mdx';
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

const source = new URL('../src/editorial/examples/AuthoringExample.mdx', import.meta.url);
const output = new URL('../src/editorial/generated/AuthoringExample.js', import.meta.url);

export async function compileExample() {
  try {
    const content = await readFile(source, 'utf8');
    const result = await compile({ path: source.pathname, value: content });
    await mkdir(new URL('../src/editorial/generated/', import.meta.url), { recursive: true });
    await writeFile(output, String(result));
    console.log('Compiled MDX authoring example.');
  } catch (error) {
    await rm(output, { force: true });
    throw error;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  await compileExample();
}
