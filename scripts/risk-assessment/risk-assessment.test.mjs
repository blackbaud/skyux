import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { after, before, describe, it } from 'node:test';

import {
  applyLabels,
  assessDiff,
  buildComment,
  classifyVersionChange,
  combineRisk,
  exportedNames,
  isBarrel,
  isForkPullRequestRun,
  lowerTowards,
  parseCodeRabbitSummary,
  parseNumstat,
  pullRequestPatchId,
  scoreBarrel,
  scoreComplexity,
  scorePackageJson,
  scorePath,
  upsertComment,
} from './risk-assessment.mjs';

const HEAD = '1c3966799555377b96b04e1362c9bc9deb18de2a';

function walkthrough() {
  return `<!-- This is an auto-generated comment: summarize by coderabbit.ai -->
Related PR: **Estimated code review effort:** 1 (Trivial) | ~5 minutes
**Merge Risk:** **🔴 Critical**
<!-- change_assessment_start -->
**Estimated code review effort:** 4 (Complex) | ~60 minutes

<!-- change_assessment_commit:"${HEAD}" -->
<!-- change_assessment_end -->
<summary><strong>Merge Risk:</strong> <strong><picture></picture> Low</strong> · up to <code>1c396</code></summary>
<!-- final_review_risk_start -->
<!-- final_review_risk_label
**Merge Risk:** **🔵 Low** · up to \`1c396\`
-->
<!-- final_review_risk_coverage:{"sourceCommitId":"${HEAD}","coveredCommitId":"${HEAD}","kind":"reviewed"} -->
<!-- final_review_risk_end -->`;
}

describe('scorePath', () => {
  for (const [path, risk] of [
    ['libs/components/code-examples/src/lib/modules/x/x.component.ts', 1],
    ['libs/components/code-examples/src/lib/modules/x/x.component.scss', 1],
    ['apps/playground/src/main.ts', 1],
    ['README.md', 1],
    ['.github/skills/review-pr/SKILL.md', 1],
    ['.claude/settings.json', 1],
    ['libs/components/core/src/lib/foo.spec.ts', 1],
    ['libs/components/forms/src/assets/locales/resources_en_US.json', 1],
    ['libs/components/forms/src/lib/forms-resources.module.ts', 1],
    ['package-lock.json', 1],
    ['libs/components/forms/src/lib/input-box/input-box.component.ts', 2],
    ['libs/components/forms/testing/src/modules/input-box/harness.ts', 2],
    ['.github/workflows/ci.yml', 2],
    ['nx.json', 2],
    ['libs/components/forms/src/lib/input-box/input-box.component.scss', 3],
    ['libs/components/theme/src/lib/theme.service.ts', 3],
    ['libs/components/core/src/lib/numeric/numeric.service.ts', 3],
    ['libs/components/i18n/src/lib/i18n.ts', 3],
    ['libs/components/packages/src/schematics/migrations/x/index.ts', 3],
    ['libs/sdk/testing-schematics/src/index.ts', 3],
    ['libs/sdk/skyux-eslint/src/rules/x.ts', 3],
    ['scripts/__snapshots__/deprecations.json', 4],
  ]) {
    it(`scores ${path} as ${risk}`, () => {
      assert.equal(scorePath(path).risk, risk);
    });
  }
});

describe('scorePath floors', () => {
  it('makes deprecation changes a hard floor', () => {
    assert.deepEqual(scorePath('scripts/__snapshots__/deprecations.json'), {
      risk: 4,
      reason: 'new or changed deprecations',
      floor: true,
    });
  });

  it('leaves other path scores adjustable', () => {
    assert.equal(
      scorePath('libs/components/forms/src/a.scss').floor,
      undefined,
    );
  });
});

describe('isBarrel', () => {
  it('matches published barrels and secondary entry points', () => {
    assert.ok(isBarrel('libs/components/forms/src/index.ts'));
    assert.ok(isBarrel('libs/components/forms/testing/src/public-api.ts'));
    assert.ok(isBarrel('libs/sdk/testing/private/src/index.ts'));
  });

  it('ignores code examples and fixtures', () => {
    assert.ok(!isBarrel('libs/components/code-examples/src/index.ts'));
    assert.ok(
      !isBarrel('libs/components/manifest-generator/fixtures/a/src/index.ts'),
    );
    assert.ok(!isBarrel('libs/components/forms/src/lib/index.ts'));
  });
});

describe('exportedNames', () => {
  it('reads names, aliases, and type exports across lines', () => {
    const source = [
      "export { SkyA, SkyB as SkyC } from './a';",
      'export type {',
      '  SkyD,',
      '  // a comment',
      '  type SkyE,',
      "} from './d';",
      "export { SkyF as λ1 } from './f';",
      'export const skyG = 1;',
      'export async function skyI() {}',
      "export * from './h';",
      'export default [];',
    ].join('\n');
    assert.deepEqual(
      [...exportedNames(source)].sort(),
      [
        "export * from './h'",
        'SkyA',
        'SkyC',
        'SkyD',
        'SkyE',
        'export default',
        'skyG',
        'skyI',
      ].sort(),
    );
  });
});

describe('scoreBarrel', () => {
  it('floors a removed export at 5', () => {
    assert.deepEqual(
      scoreBarrel(
        "export { SkyA, SkyB } from './a';",
        "export { SkyA } from './a';",
      ),
      { risk: 5, reason: 'removes or renames public API', floor: true },
    );
  });

  it('scores a rename as a removal', () => {
    assert.equal(
      scoreBarrel("export { SkyA } from './a';", "export { SkyB } from './a';")
        .risk,
      5,
    );
  });

  it('scores an export added to an existing line as 3', () => {
    assert.equal(
      scoreBarrel(
        "export { SkyA } from './a';",
        "export { SkyA, SkyB } from './a';",
      ).risk,
      3,
    );
  });

  it('scores a moved source file, a type-only switch, or a changed default as 2', () => {
    assert.equal(
      scoreBarrel(
        "export { SkyA } from './lib/a';\nexport default [a];",
        "export type { SkyA } from './lib/x/a';\nexport default [a, b];",
      ).risk,
      2,
    );
  });

  it('ignores removed λ exports', () => {
    assert.equal(scoreBarrel("export { SkyA as λ4 } from './a';", '').risk, 2);
  });

  it('scores a new barrel as added API and a deleted one as removed', () => {
    assert.equal(scoreBarrel('', "export { SkyA } from './a';").risk, 3);
    assert.equal(scoreBarrel("export { SkyA } from './a';", '').risk, 5);
  });
});

describe('classifyVersionChange', () => {
  for (const [before, after, expected] of [
    ['^21.0.0', '^21.0.0 || ^22.0.0', 'widened'],
    ['1.2.3', '1.2.4', 'patch'],
    ['~1.2.3', '~1.2.4', 'patch'],
    ['^36.1.0', '^36.2.0', 'minor'],
    ['^15.0.0-alpha.15', '^15.8.0', 'minor'],
    ['^14.0.0', '^15.0.0', 'major'],
    ['github:org/repo#1.0.0', 'github:org/repo#2.0.0', 'unknown'],
    ['^21.0.0 || ^22.0.0', '^22.0.0', 'major'],
    ['^20.0.0 || ^21.0.0', '^21.0.0 || ^22.0.0', 'major'],
    ['^20.0.0 || ^21.0.0', '^20.0.0 || ^22.0.0', 'major'],
    ['^21.1.0 || ^22.0.0', '^21.1.0 || ^22.3.0', 'minor'],
    ['^21.1.0 || ^22.0.0', '^21.1.0 || ^22.0.1', 'patch'],
    ['^21.1.0 || ^21.9.0', '^21.9.0', 'minor'],
    ['^1.2.3', '~1.2.3', 'unknown'],
    ['^20.0.0', '~21.0.0', 'major'],
  ]) {
    it(`classifies ${before} -> ${after} as ${expected}`, () => {
      assert.equal(classifyVersionChange(before, after), expected);
    });
  }
});

describe('scorePackageJson', () => {
  const score = (before, after) =>
    combineRisk(
      scorePackageJson('libs/components/core/package.json', before, after),
    );

  it('caps the private root package at 2 without a floor', () => {
    assert.deepEqual(
      combineRisk(
        scorePackageJson(
          'package.json',
          { dependencies: { '@eslint/js': '9.39.5' } },
          { dependencies: { '@eslint/js': '10.0.0' } },
        ),
      ),
      {
        risk: 2,
        floor: 1,
        reasons: ['workspace major bump of @eslint/js'],
      },
    );
  });

  it('scores patch bumps and widened peers as 1', () => {
    const result = score(
      { dependencies: { a: '1.0.0' }, peerDependencies: { b: '^21.0.0' } },
      {
        dependencies: { a: '1.0.1' },
        peerDependencies: { b: '^21.0.0 || ^22.0.0' },
      },
    );
    assert.equal(result.risk, 1);
  });

  it('scores routine minor bumps of allowlisted packages as 1', () => {
    const result = score(
      { dependencies: { '@blackbaud/skyux-design-tokens': '7.9.0' } },
      { dependencies: { '@blackbaud/skyux-design-tokens': '7.10.0' } },
    );
    assert.equal(result.risk, 1);
  });

  it('scores other minor bumps as 4 without a floor', () => {
    const result = score(
      { dependencies: { 'ag-grid-community': '36.1.0' } },
      { dependencies: { 'ag-grid-community': '36.2.0' } },
    );
    assert.deepEqual([result.risk, result.floor], [4, 1]);
  });

  it('floors major bumps and raised peer minimums at 4', () => {
    assert.equal(
      score(
        { dependencies: { a: '^1.0.0' } },
        { dependencies: { a: '^2.0.0' } },
      ).floor,
      4,
    );
    assert.equal(
      score(
        { peerDependencies: { a: '^36.1.0' } },
        { peerDependencies: { a: '^36.2.0' } },
      ).floor,
      4,
    );
  });

  it('floors a raised peer minimum even for an allowlisted package', () => {
    assert.deepEqual(
      [
        score(
          { peerDependencies: { '@skyux/icons': '^11.6.0' } },
          { peerDependencies: { '@skyux/icons': '^11.7.0' } },
        ).risk,
        score(
          { peerDependencies: { '@skyux/icons': '^11.6.0' } },
          { peerDependencies: { '@skyux/icons': '^11.7.0' } },
        ).floor,
      ],
      [4, 4],
    );
  });

  it('scores an added sibling SKY UX package as 2', () => {
    assert.equal(
      score({}, { peerDependencies: { '@skyux/forms': '0.0.0-PLACEHOLDER' } })
        .risk,
      2,
    );
  });

  it('scores added dependencies as 4 and removed ones as 2', () => {
    assert.equal(score({}, { dependencies: { a: '1.0.0' } }).risk, 4);
    assert.equal(score({ dependencies: { a: '1.0.0' } }, {}).risk, 2);
  });

  it('scores devDependency and metadata changes as 2', () => {
    assert.equal(
      score(
        { devDependencies: { a: '1.0.0' } },
        { devDependencies: { a: '2.0.0' } },
      ).risk,
      2,
    );
  });

  it('scores an unchanged file as 1', () => {
    assert.equal(score({ name: 'a' }, { name: 'a' }).risk, 1);
  });
});

describe('combineRisk', () => {
  it('returns the highest score, highest floor, and its reasons', () => {
    assert.deepEqual(
      combineRisk([
        { risk: 1, reason: 'docs' },
        { risk: 4, reason: 'major bump of a', floor: true },
        { risk: 4, reason: 'adds dependencies b' },
        { risk: 3, reason: 'styles' },
      ]),
      {
        risk: 4,
        floor: 4,
        reasons: ['major bump of a', 'adds dependencies b'],
      },
    );
  });

  it('defaults an empty diff to 1', () => {
    assert.deepEqual(combineRisk([]), { risk: 1, floor: 1, reasons: [] });
  });
});

describe('scoreComplexity', () => {
  const file = (path, lines = 1) => ({ path, additions: lines, deletions: 0 });

  it('scores a small single-project change as 1', () => {
    assert.equal(
      scoreComplexity([file('libs/components/forms/src/a.ts', 10)]).complexity,
      1,
    );
  });

  it('takes the highest of the line, file, and project buckets', () => {
    assert.equal(
      scoreComplexity([file('libs/components/forms/src/a.ts', 700)]).complexity,
      4,
    );
    const manyProjects = Array.from({ length: 10 }, (_, i) =>
      file(`libs/components/lib${i}/src/a.ts`),
    );
    assert.equal(scoreComplexity(manyProjects).complexity, 5);
  });

  it('counts only published libraries, not code examples or apps', () => {
    const result = scoreComplexity([
      file('libs/components/forms/src/a.ts'),
      file('libs/components/code-examples/src/a.ts'),
      file('apps/playground/src/a.ts'),
      file('apps/e2e/forms-storybook/src/a.ts'),
    ]);
    assert.equal(result.detail, '4 lines, 4 files, 1 libraries');
  });

  it('ignores lockfiles, snapshots, changelogs, and locale files', () => {
    const result = scoreComplexity([
      file('package-lock.json', 5000),
      file('scripts/__snapshots__/deprecations.json', 500),
      file('CHANGELOG.md', 500),
      file(
        'libs/components/forms/src/assets/locales/resources_fr_CA.json',
        500,
      ),
    ]);
    assert.deepEqual(result, {
      complexity: 1,
      detail: '0 lines, 0 files, 0 libraries',
    });
  });
});

describe('parseNumstat', () => {
  it('reads changed, binary, and renamed files', () => {
    assert.deepEqual(
      parseNumstat('3\t1\ta.ts\0-\t-\timg.png\x000\t0\t\0old.ts\0new.ts\0'),
      [
        { additions: 3, deletions: 1, path: 'a.ts' },
        { additions: 0, deletions: 0, path: 'img.png' },
        { additions: 0, deletions: 0, path: 'new.ts', from: 'old.ts' },
      ],
    );
  });
});

describe('parseCodeRabbitSummary', () => {
  it('reads effort and merge risk from their own sections, with their commits', () => {
    assert.deepEqual(parseCodeRabbitSummary(walkthrough()), {
      effort: { level: 4, minutes: 60, commit: HEAD },
      mergeRisk: { level: 2, name: 'Low', commit: HEAD },
    });
  });

  it('ignores a merge risk whose covered commit is not a full SHA', () => {
    const body =
      '<!-- final_review_risk_start -->**Merge Risk:** **⚪ Minimal**\n<!-- final_review_risk_coverage:{"coveredCommitId":"--output=x"} --><!-- final_review_risk_end -->';
    assert.deepEqual(parseCodeRabbitSummary(body), {});
  });

  it('ignores an unreadable comment', () => {
    assert.deepEqual(parseCodeRabbitSummary('Review in progress'), {});
    assert.deepEqual(
      parseCodeRabbitSummary(
        '<!-- final_review_risk_start -->**Merge Risk:** **⚪ Minimal**\n<!-- final_review_risk_coverage:{bad} --><!-- final_review_risk_end -->',
      ),
      {},
    );
  });
});

describe('lowerTowards', () => {
  it('lowers by at most 2', () => {
    assert.equal(lowerTowards(5, 1, 3), 3);
    assert.equal(lowerTowards(4, 3, 3), 3);
  });

  it('never goes below the floor', () => {
    assert.equal(lowerTowards(4, 1, 3, 4), 4);
  });

  it('never raises a score', () => {
    assert.equal(lowerTowards(3, 5, 3), 3);
  });

  it('leaves scores below the threshold or without an assessment alone', () => {
    assert.equal(lowerTowards(2, 1, 3), 2);
    assert.equal(lowerTowards(4, undefined, 3), 4);
  });
});

describe('buildComment', () => {
  const assessment = (riskFinal, complexityFinal) => ({
    risk: { computed: 4, final: riskFinal, reasons: ['minor change to a'] },
    complexity: {
      computed: 5,
      final: complexityFinal,
      detail: '2000 lines, 80 files, 12 libraries',
    },
    codeRabbit: {
      mergeRisk: { level: 1, name: 'Minimal' },
      effort: { level: 2, minutes: 10 },
    },
  });

  it('explains each lowered score', () => {
    const body = buildComment(assessment(2, 3), HEAD);
    assert.match(body, /^<!-- risk-assessment -->/);
    assert.match(body, /Risk assessment for 1c39667/);
    assert.match(body, /\*\*Risk\*\* lowered from 4 to 2/);
    assert.match(body, /\*\*Complexity\*\* lowered from 5 to 3/);
  });

  it('returns undefined when nothing was lowered', () => {
    assert.equal(buildComment(assessment(4, 5), HEAD), undefined);
  });
});

describe('isForkPullRequestRun', () => {
  const pr = (headRepo) => ({
    head: { repo: headRepo && { full_name: headRepo } },
    base: { repo: { full_name: 'blackbaud/skyux' } },
  });

  it('is true for a pull_request run from a fork', () => {
    assert.equal(
      isForkPullRequestRun('pull_request', pr('someone/skyux')),
      true,
    );
  });

  it('is true for a pull_request run from a deleted fork', () => {
    assert.equal(isForkPullRequestRun('pull_request', pr(null)), true);
  });

  it('is false for a pull_request run from the base repository', () => {
    assert.equal(
      isForkPullRequestRun('pull_request', pr('blackbaud/skyux')),
      false,
    );
  });

  it('is false for an issue_comment run from a fork', () => {
    assert.equal(
      isForkPullRequestRun('issue_comment', pr('someone/skyux')),
      false,
    );
  });
});

/**
 * An in-memory stand-in for the github-script client's label and comment
 * endpoints.
 */
function fakeGitHub({ labels = [], comments = [] } = {}) {
  const state = { labels: [...labels], comments: [...comments], created: [] };
  let nextId = 100;
  const notFound = () => Object.assign(new Error('Not Found'), { status: 404 });
  const rest = {
    issues: {
      listLabelsOnIssue: () => state.labels.map((name) => ({ name })),
      listComments: () => state.comments,
      getLabel: async ({ name }) => {
        if (!state.created.includes(name)) {
          throw notFound();
        }
      },
      createLabel: async ({ name }) => {
        state.created.push(name);
      },
      addLabels: async ({ labels }) => {
        state.labels.push(...labels);
      },
      removeLabel: async ({ name }) => {
        if (!state.labels.includes(name)) {
          throw notFound();
        }
        state.labels = state.labels.filter((l) => l !== name);
      },
      createComment: async ({ body }) => {
        state.comments.push({
          id: nextId++,
          body,
          user: { login: 'github-actions[bot]' },
        });
      },
      updateComment: async ({ comment_id, body }) => {
        state.comments.find((c) => c.id === comment_id).body = body;
      },
    },
  };
  const github = { rest, paginate: async (method) => method() };
  return { github, state };
}

const label = (name) => ({ name, color: 'ffffff', description: name });
const ownComment = (id, body) => ({
  id,
  body,
  user: { login: 'github-actions[bot]' },
});

describe('applyLabels', () => {
  it('adds wanted labels, removes stale managed ones, and keeps others', async () => {
    const { github, state } = fakeGitHub({
      labels: ['risk: 5', 'complexity: 1', 'other'],
    });
    await applyLabels(github, 'o', 'r', 1, [
      label('risk: 3'),
      label('complexity: 1'),
    ]);
    assert.deepEqual(state.labels, ['complexity: 1', 'other', 'risk: 3']);
    assert.deepEqual(state.created, ['risk: 3']);
  });

  it('writes nothing when the labels already match', async () => {
    const { github, state } = fakeGitHub({
      labels: ['complexity: 2', 'risk: 1'],
    });
    github.rest.issues.addLabels = () => assert.fail('addLabels called');
    await applyLabels(github, 'o', 'r', 1, [
      label('risk: 1'),
      label('complexity: 2'),
    ]);
    assert.deepEqual(state.created, []);
  });

  it('tolerates labels created or removed by someone else', async () => {
    const { github, state } = fakeGitHub({ labels: ['risk: 4'] });
    github.rest.issues.createLabel = async () => {
      throw Object.assign(new Error('Validation Failed'), { status: 422 });
    };
    const remove = github.rest.issues.removeLabel;
    github.rest.issues.removeLabel = async (params) => {
      state.labels = state.labels.filter((l) => l !== params.name);
      await remove(params);
    };
    await applyLabels(github, 'o', 'r', 1, [label('risk: 2')]);
    assert.deepEqual(state.labels, ['risk: 2']);
  });
});

describe('upsertComment', () => {
  const marker = '<!-- risk-assessment -->';

  it('creates a comment only when there is something to explain', async () => {
    const { github, state } = fakeGitHub();
    await upsertComment(github, 'o', 'r', 1, undefined);
    assert.equal(state.comments.length, 0);
    await upsertComment(github, 'o', 'r', 1, `${marker}\nlowered`);
    assert.deepEqual(
      state.comments.map((c) => c.body),
      [`${marker}\nlowered`],
    );
  });

  it('updates the existing comment, and resets it when nothing applies', async () => {
    const { github, state } = fakeGitHub({
      comments: [ownComment(1, `${marker}\nold`)],
    });
    await upsertComment(github, 'o', 'r', 1, `${marker}\nnew`);
    assert.equal(state.comments[0].body, `${marker}\nnew`);
    await upsertComment(github, 'o', 'r', 1, undefined);
    assert.match(state.comments[0].body, /No risk or complexity adjustment/);
    assert.equal(state.comments.length, 1);
  });
});

describe('git-based assessment', () => {
  const cwd = process.cwd();
  let repo;
  const git = (...args) =>
    execFileSync(
      'git',
      [
        '-c',
        'user.name=t',
        '-c',
        'user.email=t@example.com',
        '-c',
        'commit.gpgsign=false',
        ...args,
      ],
      { cwd: repo, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] },
    ).trim();
  const commit = (file, text) => {
    mkdirSync(dirname(join(repo, file)), { recursive: true });
    writeFileSync(join(repo, file), text);
    git('add', file);
    git('commit', '-q', '-m', `${file}: ${text}`);
    return git('rev-parse', 'HEAD');
  };
  const shas = {};

  before(() => {
    repo = mkdtempSync(join(tmpdir(), 'risk-assessment-'));
    git('init', '-q', '-b', 'main');
    commit('a.txt', 'one\n');
    git('checkout', '-q', '-b', 'feature');
    shas.reviewed = commit('a.txt', 'two\n');
    git('checkout', '-q', 'main');
    commit('b.txt', 'base change\n');
    git('checkout', '-q', 'feature');
    git('merge', '-q', '--no-edit', 'main');
    shas.merged = git('rev-parse', 'HEAD');
    shas.changed = commit('a.txt', 'three\n');
    shas.whitespace = commit('a.txt', 'three \n');

    shas.barrel = commit(
      'libs/components/a/src/index.ts',
      "export { SkyA, SkyB } from './a';\n",
    );
    git('mv', 'libs/components/a/src/index.ts', 'libs/components/a/src/b.ts');
    git('commit', '-q', '-m', 'unpublish barrel');
    shas.unpublished = git('rev-parse', 'HEAD');
    mkdirSync(join(repo, 'libs/components/z/src'), { recursive: true });
    git('mv', 'libs/components/a/src/b.ts', 'libs/components/z/src/index.ts');
    git('commit', '-q', '-m', 'move library');
    shas.moved = git('rev-parse', 'HEAD');
    git(
      'mv',
      'libs/components/z/src/index.ts',
      'libs/components/z/src/public-api.ts',
    );
    git('commit', '-q', '-m', 'rename barrel within library');
    shas.renamedInLibrary = git('rev-parse', 'HEAD');

    git('update-ref', 'refs/risk-assessment/base', 'main');
    process.chdir(repo);
  });

  after(() => {
    process.chdir(cwd);
    rmSync(repo, { recursive: true, force: true });
  });

  it('matches after a merge from the base branch', () => {
    assert.ok(pullRequestPatchId(shas.reviewed));
    assert.equal(
      pullRequestPatchId(shas.merged),
      pullRequestPatchId(shas.reviewed),
    );
  });

  it('differs when the pull request changes', () => {
    assert.notEqual(
      pullRequestPatchId(shas.changed),
      pullRequestPatchId(shas.reviewed),
    );
  });

  it('differs after a whitespace-only change', () => {
    assert.notEqual(
      pullRequestPatchId(shas.whitespace),
      pullRequestPatchId(shas.changed),
    );
  });

  it('is undefined for a commit that no longer exists', () => {
    assert.equal(pullRequestPatchId('0'.repeat(40)), undefined);
  });

  it('floors a barrel renamed to a non-barrel path at 5', () => {
    assert.deepEqual(assessDiff(shas.barrel, shas.unpublished).risk, {
      risk: 5,
      floor: 5,
      reasons: ['removes or renames public API'],
    });
  });

  it('floors a barrel moved to another library at 5', () => {
    assert.deepEqual(assessDiff(shas.barrel, shas.moved).risk, {
      risk: 5,
      floor: 5,
      reasons: ['removes or renames public API'],
    });
  });

  it('does not count a barrel renamed within its library as a removal', () => {
    const { risk } = assessDiff(shas.moved, shas.renamedInLibrary);
    assert.equal(risk.risk, 2);
    assert.deepEqual(risk.reasons, [
      'changes public API exports without removing any',
    ]);
  });
});
