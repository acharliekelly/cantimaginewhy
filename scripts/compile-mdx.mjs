import { compile } from '@mdx-js/mdx';
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

const sources = [
  ['editorial/examples/AuthoringExample.mdx', 'AuthoringExample'],
  ['views/About/Introduction.mdx', 'AboutIntroduction'],
  ['views/About/Art.mdx', 'Art'],
  ['views/About/Design.mdx', 'Design'],
  ['views/About/Engineering.mdx', 'Engineering'],
];

export async function compileMdx() {
  const directory = new URL('../src/editorial/generated/', import.meta.url);
  await mkdir(directory, { recursive: true });
  for (const [path, name] of sources) {
    const source = new URL(`../src/${path}`, import.meta.url);
    const output = new URL(`${name}.js`, directory);
    try {
      const content = await readFile(source, 'utf8');
      const result = await compile({ path: source.pathname, value: content });
      await writeFile(output, String(result));
      console.log(`Compiled ${path}.`);
    } catch (error) {
      await rm(output, { force: true });
      throw error;
    }
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  await compileMdx();
}
