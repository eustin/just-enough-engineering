// just-enough-engineering — DeepSeek Harness bundle layer.
//
// Registers skills/just-enough-engineering/SKILL.md as a runtime skill. The
// markdown file is the single source of truth: the catalog fields are parsed
// from its frontmatter here, so the body and the catalog entry cannot drift.
//
// The same directory is a portable agent skill. Hosts without DSH install it by
// copying skills/just-enough-engineering/ into their skills root; this file is
// only needed for `dsh plugin add`.

import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

export const name = 'just-enough-engineering'
export const inject = ['skills']

const SKILL_DIR_URL = new URL('./skills/just-enough-engineering/', import.meta.url)
const SKILL_FILE_URL = new URL('./skills/just-enough-engineering/SKILL.md', import.meta.url)

function parseFrontmatter(raw) {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(raw)
  if (!match) throw new Error('just-enough-engineering: SKILL.md has no YAML frontmatter')
  const fields = {}
  for (const line of match[1].split(/\r?\n/)) {
    const field = /^([A-Za-z][\w-]*):\s*(.*)$/.exec(line)
    if (field) fields[field[1]] = field[2].trim()
  }
  return { fields, body: raw.slice(match[0].length).trim() }
}

export function apply(ctx) {
  const { fields, body } = parseFrontmatter(readFileSync(fileURLToPath(SKILL_FILE_URL), 'utf8'))
  if (!fields.name) throw new Error('just-enough-engineering: SKILL.md frontmatter is missing name')
  if (!fields.description) {
    throw new Error('just-enough-engineering: SKILL.md frontmatter is missing description')
  }
  ctx.skills.register({
    name: fields.name,
    description: fields.description,
    whenToUse: fields.whenToUse || undefined,
    source: 'plugin',
    content: body,
    resourceBase: {
      kind: 'directory',
      path: fileURLToPath(SKILL_DIR_URL).replace(/\\/g, '/').replace(/\/+$/, ''),
    },
  })
}
