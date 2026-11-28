/* eslint-disable no-console */
const fs = require('fs');
const path = require('path');

const languages = ['en','hi','bn','ta','te','kn','ml','mr','gu','pa','or'];
const localesDir = path.join(__dirname, '..', 'src', 'locales');

function readJson(filePath) {
  return JSON.parse(fs.readFileSync(filePath, 'utf8'));
}

function walk(baseObj, dataObj, prefix = [], missing = []) {
  Object.keys(baseObj).forEach((key) => {
    const nextPrefix = [...prefix, key];
    if (baseObj[key] && typeof baseObj[key] === 'object') {
      if (!dataObj[key]) dataObj[key] = {};
      walk(baseObj[key], dataObj[key], nextPrefix, missing);
    } else {
      let ref = dataObj;
      for (let i = 0; i < nextPrefix.length - 1; i += 1) {
        ref = ref[nextPrefix[i]] || {};
      }
      if (ref[nextPrefix[nextPrefix.length - 1]] === undefined) missing.push(nextPrefix.join('.'));
    }
  });
  return missing;
}

function main() {
  const basePath = path.join(localesDir, 'en', 'translation.json');
  const base = readJson(basePath);

  languages.forEach((lng) => {
    const filePath = path.join(localesDir, lng, 'translation.json');
    const data = readJson(filePath);
    const missing = walk(base, data, []);
    if (missing.length) {
      console.log(`${lng}: missing ${missing.length} keys`);
      console.log(missing.join('\n'));
    } else {
      console.log(`${lng}: OK`);
    }
  });
}

main();


