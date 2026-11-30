import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'

import { currentFileGroups, currentVersion, workflowVersions } from './workflow'

const root = fileURLToPath(new URL('../../../../../', import.meta.url))
const read = (path: string) => readFileSync(join(root, path), 'utf8')

const currentPaths = currentFileGroups.flatMap((group) => group.files.map((file) => file.path))

/** Todos os ficheiros que definem o fluxo: as skills listadas (com as referências) e o agente. */
const definitionPaths = currentPaths
  .flatMap((path) => {
    if (!path.endsWith('/SKILL.md')) {
      return [path]
    }

    const references = path.replace('SKILL.md', 'references')

    if (!existsSync(join(root, references))) {
      return [path]
    }

    return [path, ...readdirSync(join(root, references)).map((name) => `${references}/${name}`)]
  })
  .sort()

const fingerprint = () => {
  const hash = createHash('sha256')

  for (const path of definitionPaths) {
    hash.update(`${path}\n${read(path)}\n`)
  }

  return hash.digest('hex').slice(0, 16)
}

test('the skill declares the same version as the site', () => {
  const declared = /^ {2}version: '([\d.]+)'$/m.exec(read('.claude/skills/artigo-e2e/SKILL.md'))

  assert.equal(declared?.[1], currentVersion.version)
})

test('every public workflow file exists', () => {
  for (const path of currentPaths) {
    assert.ok(existsSync(join(root, path)), path)
  }
})

test('only the current version follows main', () => {
  for (const [index, version] of workflowVersions.entries()) {
    assert.equal(version.ref === 'main', index === 0, version.version)
  }
})

test('old versions link to files that exist in their commit', (t) => {
  for (const version of workflowVersions.slice(1)) {
    assert.match(version.ref, /^[0-9a-f]{40}$/, version.version)

    try {
      execFileSync('git', ['cat-file', '-e', version.ref], { cwd: root, stdio: 'ignore' })
    } catch {
      // Um clone superficial (por exemplo, no alojamento) pode não ter o commit.
      t.skip(`commit ${version.ref} not available`)
      return
    }

    for (const file of 'files' in version ? version.files : []) {
      execFileSync('git', ['cat-file', '-e', `${version.ref}:${file.path}`], { cwd: root })
    }
  }
})

test('changing the workflow files forces a versioning decision', () => {
  const recorded = JSON.parse(read('apps/web/src/lib/workflow/fingerprint.json'))
  const message = `The workflow files changed. Follow .claude/skills/artigo-e2e/references/versoes.md, then record {"version":"${currentVersion.version}","fingerprint":"${fingerprint()}"} in apps/web/src/lib/workflow/fingerprint.json`

  assert.deepEqual(
    recorded,
    { version: currentVersion.version, fingerprint: fingerprint() },
    message,
  )
})
