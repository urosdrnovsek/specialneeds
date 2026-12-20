// The font the long-word checks measure in. The app names no web font, so widths depend on the machine's
// fonts; the checks put DejaVu Sans (FONT=… for another installed font) before every family. It is wider
// than the phones' own fonts (Roboto, San Francisco), so text that fits in it has room to spare there,
// and results are the same on every machine (GitHub's Ubuntu runners have it; elsewhere:
// apt-get install fonts-dejavu-core). Pass the returned file to Chromium as FONTCONFIG_FILE.
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

const FONT = process.env.FONT || 'DejaVu Sans';

/** A fontconfig file that puts FONT before every family the app names (and every fallback). */
function pinFont() {
  let have = '';
  try {
    have = execFileSync('fc-list', [':', 'family'], { encoding: 'utf8' });
  } catch {}
  if (!have.split(/[\n,]/).some(f => f.trim() === FONT)) {
    console.error(
      `The font “${FONT}” is not installed (apt-get install fonts-dejavu-core), so widths would vary.`
    );
    process.exit(2);
  }
  const file = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'fit-font-')), 'fonts.conf');
  fs.writeFileSync(
    file,
    `<?xml version="1.0"?>
<!DOCTYPE fontconfig SYSTEM "fonts.dtd">
<fontconfig>
  <include ignore_missing="yes">/etc/fonts/fonts.conf</include>
  <match target="pattern"><edit name="family" mode="prepend" binding="strong"><string>${FONT}</string></edit></match>
</fontconfig>
`
  );
  return file;
}

module.exports = { pinFont, FONT };
