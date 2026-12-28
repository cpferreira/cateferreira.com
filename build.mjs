import {readFileSync, writeFileSync, existsSync} from 'node:fs'
/** @type {Record<string, string>} */
const cases = {}
for (const id of ['grubhub', 'probe', 'faebler']) {
  const html = readFileSync('cases/'+id+'.html', 'utf8')
  for (const [,path] of html.matchAll(/(?:src|poster)="([^"]+)"/g)) {
    if (!existsSync('docs/'+path)) throw Error('Missing asset '+path)
  }
  cases[id] = html
}
// The Faebler viewer names its pictures in JavaScript, so check those files too.
for (const [,file] of readFileSync('docs/scripts/worlds.js', 'utf8').matchAll(/\['([\w-]+)','/g)) {
  if (!existsSync('docs/img/faebler/'+file+'.webp')) throw Error('Missing asset '+file)
}
writeFileSync('docs/scripts/studies.js', 'window.CASES='+JSON.stringify(cases)+'\n')

// Allow JavaScript only from the portfolio's script directory on each deployment.
const origins = new Set(['https://cateferreira.com', 'https://cateferreira.netlify.app'])
for (const url of [process.env.DEPLOY_URL, process.env.DEPLOY_PRIME_URL]) {
  if (url) origins.add(new URL(url).origin)
}
const sources = [...origins].map(origin => origin + '/scripts/').join(' ')
writeFileSync('docs/_headers', `/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Content-Security-Policy: script-src ${sources}; object-src 'none'; base-uri 'self'
`)
