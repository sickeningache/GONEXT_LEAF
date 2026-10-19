'use strict';
// node scripts/stamp.js <installer.exe> : writes the SHA-256 into site.config.js so visitors can check their download.
const fs = require('fs'), path = require('path'), crypto = require('crypto');

function describe(file) {
  const st = fs.statSync(file), h = crypto.createHash('sha256');
  h.update(fs.readFileSync(file));
  const mb = st.size / 1048576;
  return { size: mb >= 10 ? `${Math.floor(mb)} MB` : `${mb.toFixed(1)} MB`, sha256: h.digest('hex') };
}
function stamp(configText, info) {
  return configText.replace(/sha256: '[^']*'/, `sha256: '${info.sha256}'`);
}
if (require.main === module) {
  const file = process.argv[2]; if (!file || !fs.existsSync(file)) { console.error('Usage: npm run stamp -- path\\to\\GONEXT_LEAF_1.0.0-TA_SETUP.exe'); process.exit(1); }
  const cfg = path.join(__dirname, '..', 'site.config.js'); const info = describe(file);
  fs.writeFileSync(cfg, stamp(fs.readFileSync(cfg, 'utf8'), info)); console.log(`Stamped sha256 ${info.sha256}`);
}
module.exports = { describe, stamp };
