module.exports = {
  input: ['src/**/*.{ts,tsx}'],
  options: {
    debug: false,
    removeUnusedKeys: false,
    sort: true,
    func: {
      list: ['t'],
      extensions: ['.ts', '.tsx']
    },
    trans: {
      component: 'Trans',
      i18nKey: 'i18nKey',
      defaultsKey: 'defaults',
      extensions: ['.tsx'],
      fallbackKey: function(ns, value) { return value; }
    },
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


