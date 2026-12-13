import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, mkdtempSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const cli = fileURLToPath(new URL('./release.mjs', import.meta.url));
const register = 'edition-review.json';
const signoffs = ['evidence', 'rights', 'accessibility', 'en', 'kmr', 'ckb'];
const claim = { id: 'guide-1.answer', digest: 'a'.repeat(64) };
const recording = {
  id: 'audio.kur-62', digest: 'b'.repeat(64), scope: 'recording',
  evidence: [{ url: 'https://commons.wikimedia.org/wiki/File:Example.wav' }],
};
const licenseUrl = 'https://creativecommons.org/licenses/by-sa/4.0/';
const approved = { date: '2000-01-01', decision: 'approved', reviewer: 'fixture-reviewer' };
const hash = data => createHash('sha256').update(data).digest('hex');

function fixture(t) {
  const cwd = mkdtempSync(join(tmpdir(), 'kurdish-release-'));
  t.after(() => rmSync(cwd, { force: true, recursive: true }));
  mkdirSync(join(cwd, 'dist', '_astro'), { recursive: true });
  const put = (path, data) => {
    mkdirSync(join(cwd, path, '..'), { recursive: true });
    writeFileSync(join(cwd, path), data);
  };
  const files = {
    [join('dist', '_astro', 'kur-62.fixture.ogg')]: Buffer.from('OggS\0fixture'),
    [join('dist', 'index.html')]: '<!doctype html><title>Test edition</title>',
    [join('dist', 'ledger.json')]: JSON.stringify([claim, recording]),
  };
  for (const [path, data] of Object.entries(files)) put(path, data);
  const edition = hash(Object.keys(files).sort().map(path => `${path}\0${hash(files[path])}\n`).join(''));
  const review = {
    ...Object.fromEntries(signoffs.map(gate => [gate, { edition, ...approved }])),
    records: Object.fromEntries([claim, recording].map(({ id, digest }) => [id, {
      digest, ...approved, locale: 'en', note: 'Fixture review of the cited evidence.',
    }])),
    grants: { [recording.id]: {
      ...approved, digest: recording.digest, source: recording.evidence[0].url, licenseUrl, expires: null,
    } },
  };
  const save = () => put(register, JSON.stringify(review));
  const run = (...args) => {
    const result = spawnSync(process.execPath, [cli, ...args], { cwd, encoding: 'utf8' });
    if (result.error) throw result.error;
    return result;
  };
  return { cwd, edition, put, review, save, run };
}

function blocked(result, diagnostic) {
  assert.equal(result.status, 1, result.stderr);
  assert.equal(result.stdout, '');
  assert.match(result.stderr, diagnostic);
}

test('current bytes, individual approvals and recording grants clear the gate without reader data', t => {
  const { edition, save, run } = fixture(t);
  save();
  const result = run();
  assert.equal(result.status, 0, result.stderr);
  assert.equal(result.stderr, '');
  assert.equal(result.stdout, `Edition SHA-256: ${edition}\nAll review records match this edition. No files have been uploaded.\n`);
});

for (const [name, change, diagnostic] of [
  ['withdrawn grant', ({ review }) => { review.grants[recording.id].decision = 'withdrawn'; }, /grants\["audio\.kur-62"\].*withdrawn/u],
  ['expired grant', ({ review }) => { review.grants[recording.id].expires = '2000-01-02'; }, /grants\["audio\.kur-62"\].*expired/u],
  ['changed source', ({ review }) => { review.grants[recording.id].source += '?oldid=1'; }, /grants\["audio\.kur-62"\].*source must match/u],
  ['missing locale signoff', ({ review }) => { delete review.kmr; }, /kmr signoff: missing/u],
  ['future signoff', ({ review }) => { review.ckb.date = '9999-12-31'; }, /ckb signoff: date/u],
  ['stale rendered bytes', ({ put }) => { put('dist/index.html', '<!doctype html><title>Changed edition</title>'); }, /evidence signoff: missing or stale edition/u],
  ['stale ledger bytes', ({ put }) => { put('dist/ledger.json', JSON.stringify([claim, recording], null, 2)); }, /evidence signoff: missing or stale edition/u],
  ['stale item approval', ({ review }) => { review.records[claim.id].digest = 'c'.repeat(64); }, /records\["guide-1\.answer"\].*stale digest/u],
  ['revoked item approval', ({ review }) => { review.records[claim.id].decision = 'revoked'; }, /records\["guide-1\.answer"\].*revoked/u],
  ['extra recording grant', ({ review }) => { review.grants['audio.kur-999'] = review.grants[recording.id]; }, /grants\["audio\.kur-999"\].*not expected/u],
]) {
  test(`blocks a release with a ${name}`, t => {
    const build = fixture(t);
    change(build);
    build.save();
    blocked(build.run(), diagnostic);
  });
}

test('reports pending decisions and withdrawn recording permissions together', t => {
  const { review, save, run } = fixture(t);
  review.grants[recording.id].decision = 'withdrawn';
  review.records[claim.id].decision = 'pending';
  save();
  blocked(run(), /records.*pending[\s\S]+grants.*withdrawn/u);
});

test('--prepare produces only a blank template, without making or reading the private register', t => {
  const { cwd, edition, put, run } = fixture(t);
  const result = run('--prepare');
  assert.equal(result.status, 0, result.stderr);
  assert.equal(result.stderr, '');
  assert.equal(existsSync(join(cwd, register)), false);
  const draft = JSON.parse(result.stdout);
  assert.equal(draft.en.edition, edition);
  assert.equal(draft.records[claim.id].digest, claim.digest);
  assert.equal(draft.grants[recording.id].source, recording.evidence[0].url);
  assert.equal('trials' in draft, false);
  put(register, result.stdout);
  blocked(run(), /evidence signoff: decision must be approved/u);
  put(register, 'not JSON: PRIVATE TEST VALUE');
  assert.equal(run('--prepare').stdout, result.stdout);
  const invalid = run();
  blocked(invalid, /invalid JSON/u);
  assert.doesNotMatch(invalid.stderr, /PRIVATE TEST VALUE/u);
});

for (const [name, change, diagnostic] of [
  ['empty ledger', ({ put }) => put('dist/ledger.json', '[]'), /nonempty array/u],
  ['malformed localized card', ({ put }) => put('dist/ckb/worlds/geography/index.html', '<dd><p>[object Object]</p></dd>'), /Unrendered object.*geography/u],
  ['PDF', ({ put }) => put('dist/paper.PDF', '%PDF-1.7'), /private artifact/u],
  ['dotfile', ({ put }) => put('dist/.preview', 'fixture'), /private artifact/u],
  ['bundled register', ({ put }) => put('dist/_astro/edition-review.json', '{}'), /private artifact/u],
  ['symlink', ({ cwd }) => symlinkSync('index.html', join(cwd, 'dist', 'linked.html'), 'file'), /symlink/u],
  ['unregistered Ogg', ({ put }) => put('dist/_astro/kur-999.fixture.ogg', 'OggS\0fixture'), /Unregistered Ogg clip/u],
]) {
  test(`--prepare reports an unusable build with a ${name}`, t => {
    const build = fixture(t);
    change(build);
    blocked(build.run('--prepare'), diagnostic);
  });
}
