// Exact schema provenance: codehubbers/OrbitOS@1cb2fdffc91ac2cc931d025541223388f23779f1
// orbit.schema.json Git blob: 2e3e199dd5af6c9273e89fb0b7cc96cf7a1a4c65
// Update the vendored schema and this digest together after reviewing upstream changes.
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const EXPECTED_SHA256 = '10fce0eb9ac7bcfcd37a1e69111b97b4e77df7f63ab1b77ed6136a61f423babc';
function checkSchema(file = path.resolve(__dirname, '..', 'orbit.schema.json')) {
  if (!fs.lstatSync(file).isFile()) throw new Error('Schema must be a regular file');
  const raw = fs.readFileSync(file);
  const parsed = JSON.parse(raw.toString('utf8'));
  if (crypto.createHash('sha256').update(raw).digest('hex') !== EXPECTED_SHA256) {
    throw new Error('Schema differs from reviewed OrbitOS revision; update provenance deliberately');
  }
  return parsed;
}
if (require.main === module) {
  try {
    checkSchema();
    console.log('PASS: pinned OrbitOS manifest schema is present and byte-identical');
  } catch (err) {
    console.error(`Schema preflight failed: ${err.message}`);
    process.exitCode = 1;
  }
}
module.exports = { checkSchema };
