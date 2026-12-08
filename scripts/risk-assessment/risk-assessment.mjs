import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const CODERABBIT_LOGIN = 'coderabbitai[bot]';
const ACTIONS_LOGIN = 'github-actions[bot]';
const COMMENT_MARKER = '<!-- risk-assessment -->';

/**
 * Minor bumps of these packages are routine and are scored like patch bumps.
 */
const ROUTINE_MINOR_BUMPS = new Set([
  '@blackbaud/skyux-design-tokens',
  '@skyux/icons',
]);

export const RISK_LABELS = [
  {
    name: 'risk: 1',
    color: '0e8a16',
    description: 'Cannot affect consumers: docs, tests, code examples, apps',
  },
  {
    name: 'risk: 2',
    color: '8bc34a',
    description: 'Internal library code, tooling, or workflow change',
  },
  {
    name: 'risk: 3',
    color: 'fbca04',
    description:
      'Styles, schematics, lint rules, core/i18n, or added public API',
  },
  {
    name: 'risk: 4',
    color: 'f9a03f',
    description: 'Dependency change or new deprecation',
  },
  {
    name: 'risk: 5',
    color: 'd73a4a',
    description: 'Removes or renames public API',
  },
];

export const COMPLEXITY_LABELS = [
  {
    name: 'complexity: 1',
    color: 'c5def5',
    description: 'Trivial: about 5 minutes to review',
  },
  {
    name: 'complexity: 2',
    color: '9cc3f0',
    description: 'Simple: about 10-15 minutes to review',
  },
  {
    name: 'complexity: 3',
    color: '5b9ee6',
    description: 'Moderate: about 20-30 minutes to review',
  },
  {
    name: 'complexity: 4',
    color: '1f6feb',
    description: 'Complex: about 45-60 minutes to review',
  },
  {
    name: 'complexity: 5',
    color: '0b3d91',
    description: 'Very complex: 90 minutes or more to review',
  },
];

// First match wins, so narrower low-risk rules come before broader ones.
const PATH_RULES = [
  [/^libs\/components\/code-examples\//, 1, 'code examples'],
  [/^apps\//, 1, 'unpublished apps'],
  [/\.md$/, 1, 'documentation'],
  [
    /^\.(claude|agents)\/|^\.github\/(skills|instructions)\//,
    1,
    'agent instructions',
  ],
  [/\.(spec|test|stories)\.ts$|\/fixtures\//, 1, 'tests'],
  [
    /\/assets\/locales\/[^/]+\.json$|-resources\.module\.ts$/,
    1,
    'translations',
  ],
  [/^package-lock\.json$/, 1, 'lockfile'],
  [
    /^libs\/components\/packages\/(src\/schematics\/|(collection|migrations)\.json$)|^libs\/components\/i18n\/schematics\/|^libs\/sdk\/[^/]+-schematics\//,
    3,
    'schematics that run in consumer projects',
  ],
  [
    /^libs\/sdk\/(skyux-eslint|skyux-stylelint|eslint-config|eslint-config-skyux|stylelint-config-skyux)\//,
    3,
    'lint rules that run in consumer projects',
  ],
  [/\.scss$|^libs\/components\/theme\//, 3, 'styles'],
  [
    /^libs\/components\/(core|i18n)\/src\//,
    3,
    'a library most others depend on',
  ],
];

const BARREL = /^libs\/.+\/src\/(index|public-api)\.ts$/;
const PACKAGE_JSON = /^(libs\/[^/]+\/[^/]+\/)?package\.json$/;
const DEPRECATIONS = 'scripts/__snapshots__/deprecations.json';
const BREAKING_TITLE = /^\w+(\([^)]*\))?!:/;
const PRERELEASE_MAJOR = /^\d+\.0\.0-/;

// Generated or bulk files that would inflate size without adding review time.
const SIZE_EXCLUDED =
  /(^|\/)package-lock\.json$|(^|\/)__snapshots__\/|(^|\/)CHANGELOG\.md$|\/assets\/locales\/[^/]+\.json$|-resources\.module\.ts$|^libs\/components\/code-examples\/routes\/src\/index\.ts$/;

/**
 * Whether a changed file is a published public API barrel.
 */
export function isBarrel(path) {
  return (
    BARREL.test(path) &&
    publishedLibraryOf(path) !== undefined &&
    !path.includes('/fixtures/')
  );
}

/**
 * Scores a changed file by path. Barrels are also scored from their content;
 * package.json files and the deprecations snapshot only from their content.
 */
export function scorePath(path) {
  for (const [pattern, risk, reason] of PATH_RULES) {
    if (pattern.test(path)) {
      return { risk, reason };
    }
  }
  return { risk: 2, reason: 'library code or tooling' };
}

/**
 * Lists the names a barrel exports, taking the alias of `X as Y`. Type-only
 * exports are listed as `type:Name`, since consumers lose the runtime value
 * when an export becomes type-only. An `X as λN` export is listed as `λ:X`:
 * the λ name is internal, but the component behind it stays public through
 * its selector. Names prefixed with `_` are internal and omitted. `export *`,
 * `export default`, and `export =` are listed as their statement text.
 */
export function exportedNames(source) {
  const code = source.replace(/\/\*[\s\S]*?\*\/|\/\/[^\n]*/g, '');
  const names = new Set();
  const add = (name, typeOnly) => {
    if (name && !/^(λ:)?_/.test(name)) {
      names.add(typeOnly ? `type:${name}` : name);
    }
  };

  for (const [, typeKeyword, specifiers] of code.matchAll(
    /export\s+(type\s+)?\{([^}]*)\}/g,
  )) {
    for (const specifier of specifiers.split(',')) {
      const typeOnly = Boolean(typeKeyword) || /^\s*type\s/.test(specifier);
      const [name, alias = name] = specifier
        .replace(/^\s*type\s+/, '')
        .trim()
        .split(/\s+as\s+/);
      add(alias.startsWith('λ') ? `λ:${name}` : alias, typeOnly);
    }
  }
  for (const [, kind, name] of code.matchAll(
    /export\s+(?:declare\s+)?(?:abstract\s+)?(?:async\s+)?(const|let|function|class|interface|type|enum)\s+([\w$]+)/g,
  )) {
    add(name, kind === 'interface' || kind === 'type');
  }
  for (const [statement] of code.matchAll(
    /export\s+(?:\*[^;\n]*|default\b|=)/g,
  )) {
    names.add(statement.replace(/\s+/g, ' ').trim());
  }

  return names;
}

/**
 * Whether `names` lists `name`. A value export also provides its type.
 */
function provides(names, name) {
  return (
    names.has(name) ||
    (name.startsWith('type:') && names.has(name.slice('type:'.length)))
  );
}

/**
 * Scores a public API barrel from the names it exports before and after the
 * change. Moving an export's source file or reordering exports keeps every
 * name, so only a missing name counts as a removal.
 */
export function scoreBarrel(before, after) {
  const was = exportedNames(before);
  const now = exportedNames(after);
  if ([...was].some((name) => !provides(now, name))) {
    return { risk: 5, reason: 'removes or renames public API', floor: 5 };
  }
  if ([...now].some((name) => !provides(was, name))) {
    return { risk: 3, reason: 'adds public API' };
  }
  return { risk: 2, reason: 'changes public API exports without removing any' };
}

/**
 * Scores a change to the deprecations snapshot. A new or changed entry is a
 * new deprecation; a removed entry is a lifted deprecation, a revert, or a
 * removed API, which the barrel and the title's breaking change marker score.
 */
export function scoreDeprecations(before, after) {
  const was = new Set(Array.isArray(before) ? before : []);
  if ((Array.isArray(after) ? after : []).some((entry) => !was.has(entry))) {
    return { risk: 4, reason: 'new or changed deprecations', floor: 4 };
  }
  return { risk: 2, reason: 'removes or reorders deprecations' };
}

/**
 * Scores a pull request title carrying the Conventional Commits breaking
 * change marker, which also covers breaks no file rule can see. While the
 * base branch is on a prerelease of the next major, breaking changes are
 * planned, so the marker raises the files' risk by 1 instead of to 5.
 */
export function scoreTitle(title, fileRisk, prerelease) {
  if (!BREAKING_TITLE.test(title)) {
    return [];
  }
  if (prerelease) {
    const risk = Math.min(fileRisk + 1, 5);
    return [
      {
        risk,
        reason: 'planned breaking change for the next major',
        floor: risk,
      },
    ];
  }
  return [{ risk: 5, reason: 'breaking change marked in the title', floor: 5 }];
}

const SINGLE_VERSION = /^[\^~=v]?\s*(\d+)\.(\d+)\.(\d+)(-[\w.]+)?$/;

/**
 * Classifies how a dependency's version specifier changed.
 * @returns 'widened' | 'patch' | 'minor' | 'major' | 'unknown'
 */
export function classifyVersionChange(before, after) {
  const beforeRanges = before.split(/\s*\|\|\s*/);
  const afterRanges = after.split(/\s*\|\|\s*/);
  if (
    afterRanges.length > beforeRanges.length &&
    beforeRanges.every((range) => afterRanges.includes(range))
  ) {
    return 'widened';
  }

  const from = versionsByMajor(beforeRanges);
  const to = versionsByMajor(afterRanges);
  if (!from || !to) {
    return 'unknown';
  }
  // A changed operator, such as `^` to `~`, can narrow the range.
  const fromOperators = operators(beforeRanges);
  const toOperators = operators(afterRanges);
  const sameOperators =
    fromOperators.size === toOperators.size &&
    [...fromOperators].every((operator) => toOperators.has(operator));
  const keepsEveryMajorWithoutRaising = [...from].every(
    ([major, version]) =>
      to.has(major) && compareVersions(to.get(major), version) <= 0,
  );
  if (
    sameOperators &&
    keepsEveryMajorWithoutRaising &&
    (to.size > from.size ||
      [...from].some(
        ([major, version]) => compareVersions(to.get(major), version) < 0,
      ))
  ) {
    return 'widened';
  }
  if (
    from.size !== to.size ||
    [...from.keys()].some((major) => !to.has(major))
  ) {
    return 'major';
  }
  if (!sameOperators) {
    return 'unknown';
  }
  if ([...from].some(([major, [minor]]) => to.get(major)[0] !== minor)) {
    return 'minor';
  }
  return 'patch';
}

/**
 * Maps each major version in a `||` range list to its lowest `[minor, patch]`.
 */
function versionsByMajor(ranges) {
  const versions = ranges.map((range) => SINGLE_VERSION.exec(range.trim()));
  if (!versions.every(Boolean)) {
    return undefined;
  }
  const byMajor = new Map();
  for (const [, major, minor, patch] of versions) {
    const version = [Number(minor), Number(patch)];
    const lowest = byMajor.get(Number(major));
    if (!lowest || compareVersions(version, lowest) < 0) {
      byMajor.set(Number(major), version);
    }
  }
  return byMajor;
}

/**
 * Compares two `[minor, patch]` versions of the same major.
 */
function compareVersions([minorA, patchA], [minorB, patchB]) {
  return minorA - minorB || patchA - patchB;
}

function operators(ranges) {
  return new Set(ranges.map((range) => /^[\^~=v]?/.exec(range.trim())[0]));
}

function scoreDependencyChange(name, section, before, after) {
  if (before === undefined) {
    // Sibling SKY UX packages are versioned in lockstep with this one.
    return after === '0.0.0-PLACEHOLDER'
      ? { risk: 2, reason: `adds ${section} ${name}` }
      : { risk: 4, reason: `adds ${section} ${name}`, floor: 4 };
  }
  if (after === undefined) {
    return { risk: 2, reason: `removes ${section} ${name}` };
  }

  const change = classifyVersionChange(before, after);
  if (change === 'widened' || change === 'patch') {
    return { risk: 1, reason: `${change} ${name}` };
  }
  if (change === 'major') {
    return { risk: 4, reason: `major bump of ${name}`, floor: 4 };
  }
  if (change === 'minor' && section === 'peerDependencies') {
    return { risk: 4, reason: `raises the minimum ${name} peer`, floor: 4 };
  }
  if (change === 'minor' && ROUTINE_MINOR_BUMPS.has(name)) {
    return { risk: 1, reason: `routine minor bump of ${name}` };
  }
  return { risk: 4, reason: `${change} change to ${name}` };
}

/**
 * Scores a package.json change from the dependencies it changes. The root
 * package is private workspace tooling, so its changes score at most 2; a
 * dependency that reaches consumers also changes a library's package.json.
 */
export function scorePackageJson(path, before, after) {
  const scores = [];
  const consumerSections = ['dependencies', 'peerDependencies'];

  for (const section of consumerSections) {
    const names = new Set([
      ...Object.keys(before[section] ?? {}),
      ...Object.keys(after[section] ?? {}),
    ]);
    for (const name of names) {
      const from = before[section]?.[name];
      const to = after[section]?.[name];
      if (from !== to) {
        scores.push(scoreDependencyChange(name, section, from, to));
      }
    }
  }

  const strip = (json) =>
    JSON.stringify({
      ...json,
      dependencies: undefined,
      peerDependencies: undefined,
    });
  if (strip(before) !== strip(after)) {
    scores.push({ risk: 2, reason: `${path} metadata or devDependencies` });
  }

  if (!scores.length) {
    scores.push({ risk: 1, reason: `${path} formatting` });
  }
  if (path !== 'package.json') {
    return scores;
  }
  return scores.map((score) => ({
    risk: Math.min(score.risk, 2),
    reason: `workspace ${score.reason}`,
  }));
}

/**
 * Combines per-file scores into the PR's risk. The highest score wins, and the
 * highest floor is the lowest value a CodeRabbit adjustment may reach. The
 * breakdown lists each score's distinct reasons, highest first.
 */
export function combineRisk(scores) {
  const risk = Math.max(1, ...scores.map((score) => score.risk));
  const floor = Math.max(1, ...scores.map((score) => score.floor ?? 1));
  const breakdown = [5, 4, 3, 2, 1]
    .map((level) => ({
      risk: level,
      reasons: [
        ...new Set(scores.filter((s) => s.risk === level).map((s) => s.reason)),
      ],
    }))
    .filter((level) => level.reasons.length);
  return { risk, floor, breakdown };
}

function publishedLibraryOf(path) {
  const library = /^libs\/[^/]+\/[^/]+(?=\/)/.exec(path)?.[0];
  return library === 'libs/components/code-examples' ? undefined : library;
}

function bucket(value, thresholds) {
  return 1 + thresholds.filter((threshold) => value >= threshold).length;
}

/**
 * Scores review effort from the changed line count, file count, and number of
 * published libraries touched, ignoring generated and bulk files. Code examples
 * and apps add lines and files but not libraries, since they are cheap to review
 * alongside the library they exercise; so does a library's package.json, which
 * dependency syncs touch across many libraries at once.
 * @param files [{ path, additions, deletions }]
 */
export function scoreComplexity(files) {
  const counted = files.filter((file) => !SIZE_EXCLUDED.test(file.path));
  const lines = counted.reduce(
    (total, file) => total + file.additions + file.deletions,
    0,
  );
  const libraries = new Set(
    counted
      .filter((file) => !file.path.endsWith('/package.json'))
      .map((file) => publishedLibraryOf(file.path))
      .filter(Boolean),
  ).size;

  const complexity = Math.max(
    bucket(lines, [50, 200, 600, 1500]),
    bucket(counted.length, [5, 15, 40, 100]),
    bucket(libraries, [2, 3, 5, 10]),
  );
  return {
    complexity,
    detail: `${lines} lines, ${counted.length} files, ${libraries} libraries`,
  };
}

const MERGE_RISK_LEVELS = ['Minimal', 'Low', 'Moderate', 'High', 'Critical'];

function section(body, name) {
  return (
    new RegExp(`<!-- ${name}_start -->([\\s\\S]*?)<!-- ${name}_end -->`).exec(
      body,
    )?.[1] ?? ''
  );
}

/**
 * Reads CodeRabbit's review effort and merge risk from its walkthrough
 * comment, each with the commit CodeRabbit assessed. Values are read only from
 * their own marked sections, so text quoted elsewhere in the comment is ignored.
 */
export function parseCodeRabbitSummary(body) {
  const result = {};

  const assessment = section(body, 'change_assessment');
  const effort =
    /\*\*Estimated code review effort:\*\* ([1-5]) \([^)]*\) \| ~(\d+) minutes/.exec(
      assessment,
    );
  const effortCommit =
    /<!-- change_assessment_commit:"([0-9a-f]{40})" -->/.exec(assessment)?.[1];
  if (effort && effortCommit) {
    result.effort = {
      level: Number(effort[1]),
      minutes: Number(effort[2]),
      commit: effortCommit,
    };
  }

  const risk = section(body, 'final_review_risk');
  const riskName = new RegExp(
    `\\*\\*Merge Risk:\\*\\* \\*\\*[^*]*?(${MERGE_RISK_LEVELS.join('|')})\\*\\*`,
  ).exec(risk)?.[1];
  const coverage = /<!-- final_review_risk_coverage:(\{[^\n]*?\}) -->/.exec(
    risk,
  )?.[1];
  let riskCommit;
  try {
    riskCommit = coverage && JSON.parse(coverage).coveredCommitId;
  } catch {
    // An unreadable coverage marker leaves the merge risk unassessed.
  }
  if (riskName && /^[0-9a-f]{40}$/.test(riskCommit)) {
    result.mergeRisk = {
      level: MERGE_RISK_LEVELS.indexOf(riskName) + 1,
      name: riskName,
      commit: riskCommit,
    };
  }

  return result;
}

/**
 * Lowers a high score toward CodeRabbit's assessment. The score drops by at
 * most 2, never below `floor`, and never rises.
 */
export function lowerTowards(score, assessed, threshold, floor = 1) {
  if (assessed === undefined || score < threshold) {
    return score;
  }
  return Math.min(score, Math.max(score - 2, assessed, floor));
}

/**
 * Describes each risk level in a breakdown with its reasons.
 */
function describeBreakdown(breakdown) {
  return breakdown.map((level) => `${level.risk}: ${level.reasons.join('; ')}`);
}

/**
 * Builds the comment that explains the labels.
 */
export function buildComment(assessment, headSha) {
  const { risk, complexity, codeRabbit, packages } = assessment;
  const riskLowered =
    risk.final < risk.risk
      ? ` (lowered from ${risk.risk}: CodeRabbit rated the merge risk ${codeRabbit.mergeRisk.name})`
      : '';
  const complexityLowered =
    complexity.final < complexity.complexity
      ? ` (lowered from ${complexity.complexity}: CodeRabbit estimated ~${codeRabbit.effort.minutes} minutes to review)`
      : '';
  return [
    COMMENT_MARKER,
    `### Risk assessment for ${headSha.slice(0, 7)}`,
    '',
    `**Risk ${risk.final}**${riskLowered}`,
    ...describeBreakdown(risk.breakdown).map((line) => `- ${line}`),
    '',
    `**Complexity ${complexity.final}**${complexityLowered}: ${complexity.detail}`,
    '',
    `**Packages:** ${packages.length ? packages.join(', ') : 'none'}`,
  ].join('\n');
}

function git(...args) {
  return execFileSync('git', args, {
    encoding: 'utf8',
    maxBuffer: 256 * 1024 * 1024,
    stdio: ['ignore', 'pipe', 'pipe'],
  });
}

function readTextAt(commit, path) {
  try {
    return git('show', `${commit}:${path}`);
  } catch {
    return '';
  }
}

function readJsonAt(commit, path) {
  try {
    return JSON.parse(readTextAt(commit, path) || '{}');
  } catch {
    return {};
  }
}

/**
 * Identifies the pull request's changes at `commit` relative to the base
 * branch. Merging the base branch into the pull request leaves it unchanged
 * when the merge brings no conflict resolutions.
 */
export function pullRequestPatchId(commit) {
  try {
    const mergeBase = git(
      'merge-base',
      'refs/risk-assessment/base',
      commit,
    ).trim();
    return execFileSync('git', ['patch-id', '--verbatim'], {
      input: git('diff', mergeBase, commit),
      encoding: 'utf8',
      maxBuffer: 256 * 1024 * 1024,
    }).split(' ')[0];
  } catch {
    return undefined;
  }
}

/**
 * Parses `git diff --numstat -z`. Renamed files report their new path and
 * keep the old one as `from`, and binary files count as zero lines.
 */
export function parseNumstat(output) {
  const fields = output.split('\0');
  const files = [];
  for (let i = 0; i < fields.length - 1; i++) {
    const [additions, deletions, path] = fields[i].split('\t');
    const file = {
      additions: Number(additions) || 0,
      deletions: Number(deletions) || 0,
      path,
    };
    if (path === '') {
      file.from = fields[i + 1];
      file.path = fields[i + 2];
      i += 2;
    }
    files.push(file);
  }
  return files;
}

/**
 * Scores one changed file. A barrel renamed to a path that is not a barrel, or
 * into another library, no longer publishes its exports from the original
 * package.
 */
function scoreFile(base, head, { path, from = path }) {
  if (isBarrel(path) || isBarrel(from)) {
    const before = isBarrel(from) ? readTextAt(base, from) : '';
    const after = isBarrel(path) ? readTextAt(head, path) : '';
    return publishedLibraryOf(from) === publishedLibraryOf(path)
      ? [scorePath(path), scoreBarrel(before, after)]
      : [scorePath(path), scoreBarrel(before, ''), scoreBarrel('', after)];
  }
  if (PACKAGE_JSON.test(path)) {
    return scorePackageJson(
      path,
      readJsonAt(base, path),
      readJsonAt(head, path),
    );
  }
  if (path === DEPRECATIONS) {
    return [scoreDeprecations(readJsonAt(base, path), readJsonAt(head, path))];
  }
  return [scorePath(path)];
}

/**
 * Reads a library's package name from the checkout, where its package.json is
 * already on disk, falling back to the head commit for a new library and to
 * the library's path for one with no package.json.
 */
function packageNameOf(head, library) {
  try {
    return JSON.parse(readFileSync(`${library}/package.json`, 'utf8')).name;
  } catch {
    return readJsonAt(head, `${library}/package.json`).name ?? library;
  }
}

/**
 * Scores the diff and the pull request title. A change to a published
 * library's code can reach consumers, so CodeRabbit cannot lower it below 2.
 * The workspace version is read from `base`, so a pull request cannot raise
 * it to a prerelease to soften its own breaking change.
 */
export function assessDiff(base, head, title = '') {
  const files = parseNumstat(git('diff', '--numstat', '-z', '-M', base, head));

  const scores = [];
  for (const file of files) {
    const published = publishedLibraryOf(file.path);
    for (const score of scoreFile(base, head, file)) {
      scores.push(
        published && score.risk >= 2
          ? { ...score, floor: Math.max(score.floor ?? 1, 2) }
          : score,
      );
    }
  }
  scores.push(
    ...scoreTitle(
      title,
      combineRisk(scores).risk,
      PRERELEASE_MAJOR.test(readJsonAt(base, 'package.json').version ?? ''),
    ),
  );

  const packages = [
    ...new Set(
      files.flatMap(({ path, from = path }) => [
        publishedLibraryOf(from),
        publishedLibraryOf(path),
      ]),
    ),
  ]
    .filter(Boolean)
    .map((library) => packageNameOf(head, library))
    .sort();

  return {
    risk: combineRisk(scores),
    complexity: scoreComplexity(files),
    packages,
  };
}

async function findComments(github, owner, repo, issueNumber, predicate) {
  const comments = await github.paginate(github.rest.issues.listComments, {
    owner,
    repo,
    issue_number: issueNumber,
    per_page: 100,
  });
  return comments.filter(predicate);
}

async function ensureLabel(github, owner, repo, label) {
  try {
    await github.rest.issues.getLabel({ owner, repo, name: label.name });
  } catch (error) {
    if (error.status !== 404) {
      throw error;
    }
    try {
      await github.rest.issues.createLabel({ owner, repo, ...label });
    } catch (createError) {
      // An overlapping run created it first.
      if (createError.status !== 422) {
        throw createError;
      }
    }
  }
}

export async function applyLabels(github, owner, repo, issueNumber, wanted) {
  const managed = [...RISK_LABELS, ...COMPLEXITY_LABELS].map((l) => l.name);
  const wantedNames = wanted.map((label) => label.name);
  const current = (
    await github.paginate(github.rest.issues.listLabelsOnIssue, {
      owner,
      repo,
      issue_number: issueNumber,
      per_page: 100,
    })
  ).map((label) => label.name);

  const toAdd = wanted.filter((label) => !current.includes(label.name));
  for (const label of toAdd) {
    await ensureLabel(github, owner, repo, label);
  }
  if (toAdd.length) {
    await github.rest.issues.addLabels({
      owner,
      repo,
      issue_number: issueNumber,
      labels: toAdd.map((label) => label.name),
    });
  }

  const toRemove = current.filter(
    (name) => managed.includes(name) && !wantedNames.includes(name),
  );
  for (const name of toRemove) {
    try {
      await github.rest.issues.removeLabel({
        owner,
        repo,
        issue_number: issueNumber,
        name,
      });
    } catch (error) {
      // Someone removed it after the labels were read.
      if (error.status !== 404) {
        throw error;
      }
    }
  }
}

export async function upsertComment(github, owner, repo, issueNumber, body) {
  const [existing] = await findComments(
    github,
    owner,
    repo,
    issueNumber,
    (comment) =>
      comment.user?.login === ACTIONS_LOGIN &&
      comment.body?.startsWith(COMMENT_MARKER),
  );
  if (!existing) {
    await github.rest.issues.createComment({
      owner,
      repo,
      issue_number: issueNumber,
      body,
    });
    return;
  }
  if (existing.body !== body) {
    await github.rest.issues.updateComment({
      owner,
      repo,
      comment_id: existing.id,
      body,
    });
  }
}

/**
 * Whether the run's token is read-only: a pull_request event whose head is in
 * another repository. A deleted fork leaves `head.repo` null.
 */
export function isForkPullRequestRun(eventName, pr) {
  return (
    eventName === 'pull_request' &&
    pr.head.repo?.full_name !== pr.base.repo.full_name
  );
}

/**
 * Entry point for actions/github-script. Scores the pull request from its diff,
 * lowers high scores toward CodeRabbit's assessment of the same commit, and
 * applies one risk label and one complexity label.
 */
export async function run({ github, context, core }) {
  const { owner, repo } = context.repo;
  const issueNumber =
    context.payload.pull_request?.number ?? context.payload.issue.number;
  const { data: pr } = await github.rest.pulls.get({
    owner,
    repo,
    pull_number: issueNumber,
  });

  if (pr.state !== 'open') {
    core.info('Pull request is closed.');
    return;
  }
  if (
    pr.title.startsWith('chore: release') &&
    pr.head.ref.startsWith('release-please--')
  ) {
    core.info('Release PRs are not subject to risk assessment. 🚢');
    return;
  }

  git(
    'fetch',
    '--no-tags',
    '--filter=blob:none',
    'origin',
    `+refs/heads/${pr.base.ref}:refs/risk-assessment/base`,
    `+refs/pull/${issueNumber}/head:refs/risk-assessment/head`,
  );
  const head = git('rev-parse', 'refs/risk-assessment/head').trim();
  const base = git(
    'merge-base',
    'refs/risk-assessment/base',
    'refs/risk-assessment/head',
  ).trim();

  const { risk, complexity, packages } = assessDiff(base, head, pr.title);

  const [summary] = await findComments(
    github,
    owner,
    repo,
    issueNumber,
    (comment) =>
      comment.user?.login === CODERABBIT_LOGIN &&
      comment.body?.includes('summarize by coderabbit.ai'),
  );
  // An assessment applies when CodeRabbit reviewed the head, or an earlier
  // commit with the same changes, such as before a merge from the base branch.
  // Patch IDs diff the whole pull request, so each is computed at most once,
  // and only when CodeRabbit assessed a commit other than the head.
  const patchIds = new Map();
  const patchIdOf = (commit) => {
    if (!patchIds.has(commit)) {
      patchIds.set(commit, pullRequestPatchId(commit));
    }
    return patchIds.get(commit);
  };
  const reviewedSameChanges = (commit) =>
    commit === head ||
    (patchIdOf(head) !== undefined && patchIdOf(commit) === patchIdOf(head));
  const parsed = summary ? parseCodeRabbitSummary(summary.body) : {};
  const codeRabbit = Object.fromEntries(
    Object.entries(parsed).filter(([, value]) =>
      reviewedSameChanges(value.commit),
    ),
  );

  const assessment = {
    risk: {
      ...risk,
      final: lowerTowards(
        risk.risk,
        codeRabbit.mergeRisk?.level,
        3,
        risk.floor,
      ),
    },
    complexity: {
      ...complexity,
      final: lowerTowards(complexity.complexity, codeRabbit.effort?.level, 4),
    },
    codeRabbit,
    packages,
  };

  // A pull_request run from a fork gets a read-only token. CodeRabbit's
  // comment triggers an issue_comment run from the base repository, which
  // applies the labels instead.
  if (isForkPullRequestRun(context.eventName, pr)) {
    core.notice(
      'Labels are applied after CodeRabbit comments, because pull requests from forks have a read-only token.',
    );
  } else {
    await applyLabels(github, owner, repo, issueNumber, [
      RISK_LABELS[assessment.risk.final - 1],
      COMPLEXITY_LABELS[assessment.complexity.final - 1],
    ]);
    await upsertComment(
      github,
      owner,
      repo,
      issueNumber,
      buildComment(assessment, head),
    );
  }

  await core.summary
    .addHeading(
      `Risk ${assessment.risk.final}, complexity ${assessment.complexity.final}`,
    )
    .addList([
      `Computed risk ${risk.risk} (floor ${risk.floor}): ${describeBreakdown(risk.breakdown).join(' | ')}`,
      `Computed complexity ${complexity.complexity}: ${complexity.detail}`,
      `CodeRabbit for ${head.slice(0, 7)}: merge risk ${codeRabbit.mergeRisk?.name ?? 'not yet assessed'}, effort ${codeRabbit.effort?.level ?? 'not yet assessed'}`,
    ])
    .write();
}
