import { lstatSync, readFileSync } from 'node:fs';
import { ledger } from './ledger';
import { locales } from './site';

// Read once on the build host. Never serialize reviewer identities, notes or participant data.
function countApprovals() {
  const path = 'edition-review.json';
  const file = lstatSync(path, { throwIfNoEntry: false });
  if (!file) return 0;
  if (!file.isFile()) throw new Error(`${path} must be a regular file`);
  const bytes = readFileSync(path, 'utf8');
  let register;
  try {
    register = JSON.parse(bytes);
  } catch {
    throw new Error(`${path}: invalid JSON`);
  }
  const today = new Date().toISOString().slice(0, 10);
  let count = 0;
  for (const { id, digest } of ledger) {
    const record = register?.records?.[id];
    if (record?.reviewerType !== 'ai' || record.decision !== 'approved' || record.digest !== digest) continue;
    if (!locales.includes(record.locale) || !record.reviewer?.trim() || !record.note?.trim()) continue;
    if (record.date <= today && new Date(record.date).toJSON()?.slice(0, 10) === record.date) count++;
  }
  return count;
}

export const aiApprovalCount = countApprovals();
