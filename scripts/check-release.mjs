import fs from 'node:fs'
import path from 'node:path'

const root = path.resolve(import.meta.dirname, '..')
const read = file => fs.readFileSync(path.join(root, file), 'utf8')
const pkg = JSON.parse(read('package.json'))
const version = pkg.version
const failures = []

const index = read('lib/index.js')
const hardcoded = [...index.matchAll(/\bversion:\s*'([^']+)'/g)].map(match => match[1])
for (const value of hardcoded) {
  if (value !== version) failures.push(`lib/index.js contains version '${value}', expected '${version}'`)
}
if (hardcoded.length === 0) failures.push('lib/index.js has no hardcoded version entry')

const changelog = read('CHANGELOG.md')
if (!changelog.includes(`## ${version}`)) failures.push(`CHANGELOG.md has no section for ${version}`)

const readme = read('README.md')
if (!readme.includes('[English](README.en.md)')) failures.push('README.md has no English language link')
if (!fs.existsSync(path.join(root, 'README.en.md'))) failures.push('README.en.md is missing')
const readmeEn = fs.existsSync(path.join(root, 'README.en.md')) ? read('README.en.md') : ''
if (!readmeEn.includes('[中文](README.md)')) failures.push('README.en.md has no Chinese language link')

const store = read('src/store.js')
if (!store.includes('aboutUpdateCurrent')) failures.push('About update text is missing')
if (!fs.existsSync(path.join(root, 'docs/RELEASING.md'))) failures.push('docs/RELEASING.md is missing')

if (failures.length) {
  console.error('Release check failed:')
  for (const failure of failures) console.error('- ' + failure)
  process.exit(1)
}
console.log(`Release check passed for ${pkg.name}@${version}`)
