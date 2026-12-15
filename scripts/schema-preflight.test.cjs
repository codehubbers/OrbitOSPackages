const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { checkSchema } = require('./schema-preflight.cjs');
function temp(t) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'orbit-schema-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  return path.join(dir, 'orbit.schema.json');
}
test('reviewed schema parses and matches digest', () => {
  assert.equal(checkSchema().title, 'OrbitOS App Manifest');
});
test('missing schema fails', t => {
  assert.throws(() => checkSchema(temp(t)), /ENOENT/);
});
test('malformed JSON fails', t => {
  const f = temp(t); fs.writeFileSync(f, '{');
  assert.throws(() => checkSchema(f), SyntaxError);
});
test('valid JSON with changed semantics fails', t => {
  const f = temp(t); fs.writeFileSync(f, JSON.stringify({ ...checkSchema(), required: [] }));
  assert.throws(() => checkSchema(f), /differs from reviewed/);
});
test('directory is not a regular schema file', t => {
  const f = temp(t); fs.mkdirSync(f);
  assert.throws(() => checkSchema(f), /regular file/);
});
test('symlink is not a regular schema file', t => {
  const f = temp(t); fs.symlinkSync(path.resolve(__dirname, '..', 'orbit.schema.json'), f);
  assert.throws(() => checkSchema(f), /regular file/);
});
