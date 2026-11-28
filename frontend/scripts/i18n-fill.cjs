/* eslint-disable no-console */
const fs = require('fs');
const path = require('path');

const languages = ['hi','bn','ta','te','kn','ml','mr','gu','pa','or'];
const localesDir = path.join(__dirname, '..', 'src', 'locales');

function readJson(filePath) {
  return JSON.parse(fs.readFileSync(filePath, 'utf8'));
}

function writeJson(filePath, obj) {
  fs.writeFileSync(filePath, JSON.stringify(obj, null, 2) + '\n');
}

function fillMissing(base, target) {
  if (base && typeof base === 'object' && !Array.isArray(base)) {
    const out = { ...target };
    for (const key of Object.keys(base)) {
      if (base[key] && typeof base[key] === 'object' && !Array.isArray(base[key])) {
        out[key] = fillMissing(base[key], target && typeof target[key] === 'object' ? target[key] : {});
      } else {
        if (out[key] === undefined || out[key] === '') {
          out[key] = base[key];
        }
      }
    }
    return out;
  }
  return target;
}

function main() {
  const basePath = path.join(localesDir, 'en', 'translation.json');
  const base = readJson(basePath);
  languages.forEach((lng) => {
    const filePath = path.join(localesDir, lng, 'translation.json');
    const current = readJson(filePath);
    const filled = fillMissing(base, current);
    writeJson(filePath, filled);
    console.log(`Filled missing keys for ${lng}`);
  });
}

main();


