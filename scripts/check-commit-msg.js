import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const TYPES = [
  'feat',
  'fix',
  'resolve',
  'docs',
  'refactor',
  'test',
  'chore',
  'style',
  'perf',
  'build',
  'ci',
  'revert',
];

const result = spawnSync(
  'git',
  ['symbolic-ref', '--quiet', '--short', 'HEAD'],
  { encoding: 'utf8' },
);
if (result.status !== 0) {
  console.error('Для проверки имени ветки переключитесь на локальную ветку.');
  process.exit(1);
}

const branch = result.stdout.trim();
const [subject] = readFileSync(process.argv[2], 'utf8').split(/\r?\n/u);

if (/^(Merge|Revert|fixup!|squash!)\s/u.test(subject)) {
  process.exit(0);
}

const valid = TYPES.some((type) => {
  const prefix = `${type}(${branch}): `;
  return subject.startsWith(prefix) && subject.slice(prefix.length).trim();
});

if (!valid) {
  console.error(
    `Ожидается заголовок коммита: <тип>(${branch}): описание\n` +
      `Допустимые типы: ${TYPES.join(', ')}`,
  );
  process.exitCode = 1;
}
