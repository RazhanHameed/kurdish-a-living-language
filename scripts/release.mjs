import { createHash } from 'node:crypto';
import { lstatSync, readFileSync, readdirSync } from 'node:fs';
import { basename, join } from 'node:path';

const dist = 'dist';
const ledgerPath = join(dist, 'ledger.json');
const indexPath = join(dist, 'index.html');
const register = 'edition-review.json';
const locales = ['en', 'kmr', 'ckb'];
const gates = ['evidence', 'rights', 'accessibility', ...locales];
const licenseUrl = 'https://creativecommons.org/licenses/by-sa/4.0/';
const privateNames = new Set([register, 'build.md', 'plan.md', 'storyboard.html']);
const recordingId = /^audio\.kur-\d+$/u;
const clipName = /^(kur-\d+)(?:\.[\w-]+)?\.ogg$/iu;
const object = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const text = value => typeof value === 'string' && value.trim().length > 0;
const own = (value, key) => Object.hasOwn(value, key) ? value[key] : undefined;
const sha256 = bytes => createHash('sha256').update(bytes).digest('hex');

function calendarDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/u.test(value) || value.startsWith('0000-')) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

function httpsUrl(value) {
  if (typeof value !== 'string' || !/^https:\/\/[^\s]+$/u.test(value)) return false;
  const url = URL.parse(value);
  return url !== null && !url.username && !url.password;
}

function parseJson(bytes, path) {
  try {
    return JSON.parse(bytes.toString('utf8'));
  } catch (error) {
    if (!(error instanceof SyntaxError)) throw error;
    throw new Error(`${path}: invalid JSON.`);
  }
}

function* publicFiles(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    const name = entry.name.toLowerCase();
    if (entry.isSymbolicLink()) throw new Error(`Remove the symlink from the build: ${JSON.stringify(path)}.`);
    if (name.startsWith('.') || name.endsWith('.pdf') || privateNames.has(name)) {
      throw new Error(`Remove the private artifact from the build: ${JSON.stringify(path)}.`);
    }
    if (entry.isDirectory()) yield* publicFiles(path);
    else if (entry.isFile()) yield path;
    else throw new Error(`Build artifact is not a regular file: ${JSON.stringify(path)}.`);
  }
}

function inspectEdition() {
  const root = lstatSync(dist, { throwIfNoEntry: false });
  if (!root?.isDirectory()) throw new Error('dist must be a built directory, not a symlink.');

  // Preserve the edition digest format: sorted dist-relative-to-workspace paths and byte hashes.
  const editionHash = createHash('sha256');
  const clips = new Map();
  let ledger;
  let hasIndex = false;
  for (const path of [...publicFiles(dist)].sort()) {
    const bytes = readFileSync(path);
    const header = bytes.toString('utf8', 0, 5);
    if (header === '%PDF-') throw new Error(`Remove the PDF from the build: ${JSON.stringify(path)}.`);
    if (path.endsWith('.html') && bytes.includes('[object Object]')) {
      throw new Error(`Unrendered object in ${JSON.stringify(path)}. Check the localized text before review.`);
    }
    if (/\.ogg$/iu.test(path) || header.startsWith('OggS')) {
      const match = clipName.exec(basename(path));
      if (!match || !header.startsWith('OggS')) throw new Error(`Unregistered or invalid Ogg clip: ${JSON.stringify(path)}.`);
      const id = `audio.${match[1]}`;
      if (clips.has(id)) throw new Error(`More than one Ogg clip for ${id}; keep only the current asset.`);
      clips.set(id, path);
    }
    if (path === ledgerPath) ledger = parseJson(bytes, ledgerPath);
    if (path === indexPath) hasIndex = bytes.length > 0;
    editionHash.update(`${path}\0${sha256(bytes)}\n`);
  }
  if (ledger === undefined) throw new Error(`${ledgerPath} is missing from the build.`);
  if (!Array.isArray(ledger) || ledger.length === 0) throw new Error(`${ledgerPath} must contain a nonempty array of items.`);
  if (!hasIndex) throw new Error('The build must include a nonempty dist/index.html.');

  const items = new Map();
  const recordings = new Map();
  for (const [index, item] of ledger.entries()) {
    if (!object(item) || !text(item.id) || item.id.trim() !== item.id ||
        typeof item.digest !== 'string' || !/^[0-9a-f]{64}$/u.test(item.digest)) {
      throw new Error(`${ledgerPath}[${index}] must have a nonblank id and a lowercase SHA-256 digest.`);
    }
    const { id, digest } = item;
    if (items.has(id)) throw new Error(`${ledgerPath}: duplicate item id ${JSON.stringify(id)}.`);
    items.set(id, digest);
    if (id.startsWith('audio.') || item.scope === 'recording') {
      if (!recordingId.test(id)) throw new Error(`${ledgerPath}: invalid recording id ${JSON.stringify(id)}; expected audio.kur-N.`);
      const source = Array.isArray(item.evidence) ? item.evidence[0]?.url : undefined;
      if (!httpsUrl(source)) throw new Error(`${ledgerPath}: ${id} is missing an HTTPS source at evidence[0].url.`);
      if (!clips.has(id)) throw new Error(`${ledgerPath}: ${id} has no matching Ogg asset in dist.`);
      recordings.set(id, { digest, source });
    }
  }
  for (const [id, path] of clips) {
    if (!recordings.has(id)) throw new Error(`Unregistered Ogg clip ${JSON.stringify(path)}: ${id} is missing from ${ledgerPath}.`);
  }
  return { edition: editionHash.digest('hex'), items, recordings };
}

function template({ edition, items, recordings }) {
  const blank = () => ({ decision: '', reviewer: '', date: '' });
  return {
    ...Object.fromEntries(gates.map(gate => [gate, { edition, ...blank() }])),
    records: Object.fromEntries([...items].map(([id, digest]) => [id, { digest, ...blank(), locale: '', note: '' }])),
    grants: Object.fromEntries([...recordings].map(([id, item]) => [id, { ...item, ...blank(), licenseUrl, expires: null }])),
  };
}

function checkReview(review, { edition, items, recordings }) {
  if (!object(review)) return ['The register must be a JSON object.'];
  const problems = [];
  const today = new Date().toISOString().slice(0, 10);

  function approval(entry, label, field, expected) {
    if (!object(entry)) {
      problems.push(`${label}: ${entry === undefined ? 'missing approval record' : 'expected an approval object'}.`);
      return false;
    }
    if (entry.decision !== 'approved') {
      const state = ['pending', 'revoked', 'withdrawn'].includes(entry.decision) ? ` (${entry.decision})` : '';
      problems.push(`${label}: decision must be approved${state}.`);
    }
    if (entry[field] !== expected) problems.push(`${label}: missing or stale ${field}; approval must match the current build.`);
    if (!calendarDate(entry.date) || entry.date > today) problems.push(`${label}: date must be a real YYYY-MM-DD date, no later than today.`);
    return true;
  }

  function checkKeyed(field, expected, check) {
    const entries = own(review, field);
    if (!object(entries)) {
      problems.push(`${field}: expected an object keyed by current ${ledgerPath} ids.`);
      return;
    }
    const label = id => `${field}[${JSON.stringify(id)}]`;
    for (const [id, item] of expected) check(own(entries, id), label(id), item);
    for (const id of Object.keys(entries)) {
      if (!expected.has(id)) problems.push(`${label(id)}: not expected for the current ledger.`);
    }
  }

  for (const gate of gates) {
    const entry = own(review, gate);
    const label = `${gate} signoff`;
    if (approval(entry, label, 'edition', edition) && !text(entry.reviewer)) problems.push(`${label}: reviewer is required.`);
  }
  checkKeyed('records', items, (entry, label, digest) => {
    if (!approval(entry, label, 'digest', digest)) return;
    if (!text(entry.reviewer)) problems.push(`${label}: reviewer is required.`);
    if (!locales.includes(entry.locale)) problems.push(`${label}: locale must be en, kmr or ckb.`);
    if (!text(entry.note)) problems.push(`${label}: a factual or editorial review note is required.`);
  });
  checkKeyed('grants', recordings, (entry, label, { digest, source }) => {
    if (!approval(entry, label, 'digest', digest)) return;
    if (!text(entry.reviewer)) problems.push(`${label}: reviewer is required.`);
    if (entry.source !== source) problems.push(`${label}: source must match the current ledger's evidence[0].url exactly.`);
    if (entry.licenseUrl !== licenseUrl && entry.licenseUrl !== licenseUrl.slice(0, -1)) {
      problems.push(`${label}: licenseUrl must be ${licenseUrl}.`);
    }
    if (entry.expires !== null) {
      if (!calendarDate(entry.expires)) problems.push(`${label}: expires must be null or a real YYYY-MM-DD date.`);
      else if (entry.expires < today) problems.push(`${label}: grant expired; current permission is required.`);
    }
  });

  return problems;
}

function main(args) {
  const prepare = args.length === 1 && args[0] === '--prepare';
  if (args.length && !prepare) throw new Error('Usage: node scripts/release.mjs [--prepare]');
  const build = inspectEdition();
  if (prepare) {
    console.log(JSON.stringify(template(build), null, 2));
    return;
  }
  const file = lstatSync(register, { throwIfNoEntry: false });
  if (!file) throw new Error(`Missing private ${register} (blank template: node scripts/release.mjs --prepare).`);
  if (!file.isFile()) throw new Error(`${register} must be a private regular file, not a symlink.`);
  const problems = checkReview(parseJson(readFileSync(register), register), build);
  if (problems.length) throw new Error(`${register}:\n- ${problems.join('\n- ')}`);
  console.log(`Edition SHA-256: ${build.edition}\nAll review records match this edition. No files have been uploaded.`);
}

try {
  main(process.argv.slice(2));
} catch (error) {
  console.error(`Private preview only. ${error.message}`);
  process.exitCode = 1;
}
