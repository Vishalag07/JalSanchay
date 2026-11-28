module.exports = {
  input: ['src/**/*.{ts,tsx,js,jsx}'],
  options: {
    debug: false,
    removeUnusedKeys: false,
    sort: true,
    lexers: {
      js: [{ lexer: 'JavascriptLexer' }],
      jsx: [{ lexer: 'JsxLexer' }],
      ts: [{ lexer: 'JavascriptLexer' }],
      tsx: [{ lexer: 'JsxLexer' }]
    },
    func: {
      list: ['t'],
      extensions: ['.ts', '.tsx', '.js', '.jsx']
    },
    // Disable <Trans> parsing to avoid TSX parse errors
    trans: false,
    lngs: ['en','hi','bn','ta','te','kn','ml','mr','gu','pa','or'],
    defaultLng: 'en',
    defaultNs: 'translation',
    resource: {
      loadPath: 'src/locales/{{lng}}/{{ns}}.json',
      savePath: 'src/locales/{{lng}}/{{ns}}.json'
    },
    interpolation: {
      prefix: '{{',
      suffix: '}}'
    }
  }
};

// Custom transform to strip TypeScript syntax before parsing
module.exports.transform = function customTransform(file, enc, done) {
  const path = require('path');
  const ext = path.extname(file.path);
  const content = file.contents.toString('utf8');
  let source = content;

  if (ext === '.ts' || ext === '.tsx') {
    try {
      const ts = require('typescript');
      const transpiled = ts.transpileModule(content, {
        compilerOptions: {
          jsx: 'react',
          target: 'es2018'
        }
      });
      source = transpiled.outputText;
    } catch (e) {
      // fall back to raw content if transpile fails
      source = content;
    }
  }

  this.parser.parseFuncFromString(source, { list: ['t'] });
  // Skip parsing <Trans> components to avoid JSX/TSX parser errors
  done();
};


