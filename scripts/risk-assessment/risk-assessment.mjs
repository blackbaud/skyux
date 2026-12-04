import { execFileSync } from 'node:child_process';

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

// First match wins, so narrower low-risk rules come before broader ones. A
// fourth element marks the score as a hard floor that CodeRabbit cannot lower.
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
    /^scripts\/__snapshots__\/deprecations\.json$/,
    4,
    'new or changed deprecations',
    true,
  ],
  [
    /^libs\/components\/packages\/src\/schematics\/|^libs\/sdk\/[^/]+-schematics\//,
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

// Generated or bulk files that would inflate size without adding review time.
const SIZE_EXCLUDED =
  /(^|\/)package-lock\.json$|(^|\/)__snapshots__\/|(^|\/)CHANGELOG\.md$|\/assets\/locales\/[^/]+\.json$/;

/**
 * Whether a changed file is a published public API barrel.
 */
export function isBarrel(path) {
  return (
    BARREL.test(path) &&
    !path.startsWith('libs/components/code-examples/') &&
    !path.includes('/fixtures/')
  );
}

/**
 * Scores a changed file by path. Barrels and package.json files are scored
 * from their content instead.
 */
export function scorePath(path) {
  for (const [pattern, risk, reason, floor] of PATH_RULES) {
    if (pattern.test(path)) {
      return floor ? { risk, reason, floor } : { risk, reason };
    }
  }
  return { risk: 2, reason: 'library code or tooling' };
}

/**
 * Lists the names a barrel exports, taking the alias of `X as Y`. Exports
 * prefixed with `λ` are internal and omitted. `export *`, `export default`,
 * and `export =` are listed as their statement text.
 */
export function exportedNames(source) {
  const code = source.replace(/\/\*[\s\S]*?\*\/|\/\/[^\n]*/g, '');
  const names = new Set();

  for (const [, specifiers] of code.matchAll(
    /export\s+(?:type\s+)?\{([^}]*)\}/g,
  )) {
    for (const specifier of specifiers.split(',')) {
      const name = specifier
        .replace(/^\s*type\s+/, '')
        .split(/\s+as\s+/)
        .pop()
        .trim();
      if (name) {
        names.add(name);
      }
    }
  }
  for (const [, name] of code.matchAll(
    /export\s+(?:declare\s+)?(?:abstract\s+)?(?:async\s+)?(?:const|let|function|class|interface|type|enum)\s+([\w$]+)/g,
  )) {
    names.add(name);
  }
  for (const [statement] of code.matchAll(
    /export\s+(?:\*[^;\n]*|default\b|=)/g,
  )) {
    names.add(statement.replace(/\s+/g, ' ').trim());
  }

  return new Set([...names].filter((name) => !name.startsWith('λ')));
}

/**
 * Scores a public API barrel from the names it exports before and after the
 * change. Moving an export's source file or reordering exports keeps every
 * name, so only a missing name counts as a removal.
 */
export function scoreBarrel(before, after) {
  const was = exportedNames(before);
  const now = exportedNames(after);
  if ([...was].some((name) => !now.has(name))) {
    return { risk: 5, reason: 'removes or renames public API', floor: true };
  }
  if ([...now].some((name) => !was.has(name))) {
    return { risk: 3, reason: 'adds public API' };
  }
  return { risk: 2, reason: 'changes public API exports without removing any' };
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
  if (
    from.size !== to.size ||
    [...from.keys()].some((major) => !to.has(major))
  ) {
    return 'major';
  }
  // A changed operator, such as `^` to `~`, can narrow the range.
  const [fromOperators, toOperators] = [
    operators(beforeRanges),
    operators(afterRanges),
  ];
  if (
    fromOperators.size !== toOperators.size ||
    [...fromOperators].some((operator) => !toOperators.has(operator))
  ) {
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
    if (
      !lowest ||
      version[0] < lowest[0] ||
      (version[0] === lowest[0] && version[1] < lowest[1])
    ) {
      byMajor.set(Number(major), version);
    }
  }
  return byMajor;
}

function operators(ranges) {
  return new Set(ranges.map((range) => /^[\^~=v]?/.exec(range.trim())[0]));
}

function scoreDependencyChange(name, section, before, after) {
  if (before === undefined) {
    // Sibling SKY UX packages are versioned in lockstep with this one.
    return after === '0.0.0-PLACEHOLDER'
      ? { risk: 2, reason: `adds ${section} ${name}` }
      : { risk: 4, reason: `adds ${section} ${name}` };
  }
  if (after === undefined) {
    return { risk: 2, reason: `removes ${section} ${name}` };
  }

  const change = classifyVersionChange(before, after);
  if (change === 'widened' || change === 'patch') {
    return { risk: 1, reason: `${change} ${name}` };
  }
  if (change === 'major') {
    return { risk: 4, reason: `major bump of ${name}`, floor: true };
  }
  if (change === 'minor' && section === 'peerDependencies') {
    return { risk: 4, reason: `raises the minimum ${name} peer`, floor: true };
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
  if (path === 'package.json') {
    return scoreLibraryPackageJson(path, before, after).map((score) => ({
      risk: Math.min(score.risk, 2),
      reason: `workspace ${score.reason}`,
    }));
  }
  return scoreLibraryPackageJson(path, before, after);
}

function scoreLibraryPackageJson(path, before, after) {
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

  return scores.length ? scores : [{ risk: 1, reason: `${path} formatting` }];
}

/**
 * Combines per-file scores into the PR's risk. The highest score wins, and the
 * highest hard floor is the lowest value a CodeRabbit adjustment may reach.
 */
export function combineRisk(scores) {
  const risk = Math.max(1, ...scores.map((score) => score.risk));
  const floor = Math.max(
    1,
    ...scores.filter((score) => score.floor).map((score) => score.risk),
  );
  const reasons = [
    ...new Set(
      scores.filter((score) => score.risk === risk).map((s) => s.reason),
    ),
  ];
  return { risk, floor, reasons };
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
 * alongside the library they exercise.
 * @param files [{ path, additions, deletions }]
 */
export function scoreComplexity(files) {
  const counted = files.filter((file) => !SIZE_EXCLUDED.test(file.path));
  const lines = counted.reduce(
    (total, file) => total + file.additions + file.deletions,
    0,
  );
  const libraries = new Set(
    counted.map((file) => publishedLibraryOf(file.path)).filter(Boolean),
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
  let riskCommit;
  try {
    riskCommit = JSON.parse(
      /<!-- final_review_risk_coverage:(\{[^\n]*?\}) -->/.exec(risk)?.[1],
    ).coveredCommitId;
  } catch {
    riskCommit = undefined;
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
 * Builds the explanation comment, or `undefined` when no score was lowered.
 */
export function buildComment(assessment, headSha) {
  const { risk, complexity, codeRabbit } = assessment;
  const lines = [];
  if (risk.final < risk.computed) {
    lines.push(
      `- **Risk** lowered from ${risk.computed} to ${risk.final}: CodeRabbit rated the merge risk ${codeRabbit.mergeRisk.name}. Computed from: ${risk.reasons.join('; ')}.`,
    );
  }
  if (complexity.final < complexity.computed) {
    lines.push(
      `- **Complexity** lowered from ${complexity.computed} to ${complexity.final}: CodeRabbit estimated ~${codeRabbit.effort.minutes} minutes to review (effort ${codeRabbit.effort.level}). Computed from: ${complexity.detail}.`,
    );
  }
  if (!lines.length) {
    return undefined;
  }
  return [
    COMMENT_MARKER,
    `### Risk assessment for ${headSha.slice(0, 7)}`,
    '',
    ...lines,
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

export function assessDiff(base, head) {
  const files = parseNumstat(git('diff', '--numstat', '-z', '-M', base, head));

  const scores = [];
  const barrels = [];
  for (const { path, from = path } of files) {
    if (isBarrel(path) || isBarrel(from)) {
      barrels.push({ path, from });
    } else if (PACKAGE_JSON.test(path)) {
      scores.push(
        ...scorePackageJson(
          path,
          readJsonAt(base, path),
          readJsonAt(head, path),
        ),
      );
    } else {
      scores.push(scorePath(path));
    }
  }
  // A barrel renamed to a path that is not a barrel, or into another library,
  // no longer publishes its exports from the original package.
  for (const { path, from } of barrels) {
    const before = isBarrel(from) ? readTextAt(base, from) : '';
    const after = isBarrel(path) ? readTextAt(head, path) : '';
    if (publishedLibraryOf(from) === publishedLibraryOf(path)) {
      scores.push(scoreBarrel(before, after));
    } else {
      scores.push(scoreBarrel(before, ''), scoreBarrel('', after));
    }
  }

  return { risk: combineRisk(scores), complexity: scoreComplexity(files) };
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
  if (existing) {
    const updated =
      body ??
      `${COMMENT_MARKER}\nNo risk or complexity adjustment applies to the latest commit.`;
    if (existing.body !== updated) {
      await github.rest.issues.updateComment({
        owner,
        repo,
        comment_id: existing.id,
        body: updated,
      });
    }
  } else if (body) {
    await github.rest.issues.createComment({
      owner,
      repo,
      issue_number: issueNumber,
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

  const { risk, complexity } = assessDiff(base, head);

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
  const headPatchId = pullRequestPatchId(head);
  const reviewedSameChanges = (commit) =>
    commit === head ||
    (headPatchId !== undefined && pullRequestPatchId(commit) === headPatchId);
  const parsed = summary ? parseCodeRabbitSummary(summary.body) : {};
  const codeRabbit = Object.fromEntries(
    Object.entries(parsed).filter(([, value]) =>
      reviewedSameChanges(value.commit),
    ),
  );

  const assessment = {
    risk: {
      ...risk,
      computed: risk.risk,
      final: lowerTowards(
        risk.risk,
        codeRabbit.mergeRisk?.level,
        3,
        risk.floor,
      ),
    },
    complexity: {
      ...complexity,
      computed: complexity.complexity,
      final: lowerTowards(complexity.complexity, codeRabbit.effort?.level, 4),
    },
    codeRabbit,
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
      `Computed risk ${risk.risk} (floor ${risk.floor}): ${risk.reasons.join('; ')}`,
      `Computed complexity ${complexity.complexity}: ${complexity.detail}`,
      `CodeRabbit for ${head.slice(0, 7)}: merge risk ${codeRabbit.mergeRisk?.name ?? 'not yet assessed'}, effort ${codeRabbit.effort?.level ?? 'not yet assessed'}`,
    ])
    .write();
}
