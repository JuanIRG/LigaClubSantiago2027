import { mkdirSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { resolve } from 'node:path';
import config from '../astro.config.mjs';

mkdirSync('test-results', { recursive: true });
const result = spawnSync(process.execPath, [
  resolve('node_modules/lighthouse/cli/index.js'),
  `http://127.0.0.1:4321${config.base}`,
  '--chrome-flags=--headless',
  '--output=json',
  '--output-path=./test-results/lighthouse.json',
], { stdio: 'inherit', env: process.env });
if (result.error) console.error(result.error.message);
process.exitCode = result.status ?? 1;
