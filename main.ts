// Entry for make.fun's promote bounty (post-x-promote-make-your-own-bounty-01).
// The entry itself is a post on X; this repository names it in POST.json and
// this program verifies that record locally: POST.json must exist, parse, and
// carry the post's address in its "url" field. Standard library only.

import { readFileSync } from 'node:fs';

const file = new URL('./POST.json', import.meta.url);
let record: unknown;
try {
  record = JSON.parse(readFileSync(file, 'utf8'));
} catch {
  throw new Error('POST.json is missing or is not valid JSON');
}
const url = (record as { url?: unknown } | null)?.url;
if (typeof url !== 'string' || !/^https:\/\/x\.com\/[^/]+\/status\/\d+$/.test(url)) {
  throw new Error('POST.json must carry the post address as {"url": "https://x.com/<account>/status/<id>"}');
}
// One entry per person, from the entrant's own account: refuse a record that
// names anyone else's post.
if (!url.startsWith('https://x.com/0xidantrn/status/')) {
  throw new Error('POST.json must name a post from the entrant account @0xidantrn');
}
console.log(`entry post: ${url}`);
