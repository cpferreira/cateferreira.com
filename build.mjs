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
writeFileSync('docs/studies.js', 'window.CASES='+JSON.stringify(cases)+'\n')
