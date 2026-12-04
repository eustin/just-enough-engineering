import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { apply, name as pluginName } from '../index.js'

const ROOT = fileURLToPath(new URL('../', import.meta.url))
const read = (path) => readFileSync(join(ROOT, path), 'utf8')
const pkg = JSON.parse(read('package.json'))

test('plugin name matches the package name', () => {
  assert.equal(pluginName, 'just-enough-engineering')
})

test('registers exactly one skill with valid catalog fields', () => {
  const registered = []
  apply({ skills: { register: (skill) => registered.push(skill) } })

  assert.equal(registered.length, 1)
  const [skill] = registered
  assert.match(skill.name, /^[a-z0-9]+(?:-[a-z0-9]+)*$/)
  assert.equal(skill.name, 'just-enough-engineering')
  assert.ok(skill.description.length > 0)
  assert.ok(
    skill.description.length <= 500,
    `description is ${skill.description.length} chars, DSH catalog cap is 500`,
  )
  assert.ok(!skill.description.includes('\n'))
  assert.equal(skill.source, 'plugin')
  assert.equal(skill.resourceBase.kind, 'directory')
  assert.ok(skill.resourceBase.path.startsWith('/'))
  assert.ok(existsSync(join(skill.resourceBase.path, 'SKILL.md')))
  assert.ok(skill.content.length > 1000)
  assert.ok(!skill.content.startsWith('---'))
  assert.match(skill.content, /^# /)
})

test('manifest patch and exported files exist', () => {
  assert.equal(pkg.dsh.bundle.patch, './cordis.patch.yml')
  assert.ok(existsSync(join(ROOT, pkg.dsh.bundle.patch)))
  assert.ok(existsSync(join(ROOT, pkg.exports['./icon'])))
  for (const required of [
    'index.js',
    'cordis.patch.yml',
    'skills/',
    'locale/',
    'docs/',
    'icon.svg',
    'README.md',
    'CHANGELOG.md',
    'LICENSE',
  ]) {
    assert.ok(pkg.files.includes(required), `files[] is missing ${required}`)
  }
})

test('bundle patch inserts the package row', () => {
  const patch = read('cordis.patch.yml')
  assert.match(patch, /- insert:/)
  assert.match(patch, new RegExp(`name:\\s*'?${pkg.name}'?`))
})

test('locale metadata and its detail document exist', () => {
  const locale = JSON.parse(read('locale/en.json'))
  assert.ok(locale.meta.title)
  assert.ok(locale.meta.description)
  assert.ok(existsSync(join(ROOT, locale.meta.detail)))
})

test('icon is a complete svg', () => {
  const icon = read('icon.svg')
  assert.match(icon, /^<svg[\s>]/)
  assert.match(icon, /<\/svg>\s*$/)
})
