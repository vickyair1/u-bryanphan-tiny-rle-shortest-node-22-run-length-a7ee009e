import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
writeFileSync('/output/' + readdirSync('/input')[0].replace(/in/, 'out'), readFileSync('/input/' + readdirSync('/input')[0], 'utf8').split('\n').slice(1).join('\n').replace(/(.)\1*/g, (line) => line.length + line[0]));
