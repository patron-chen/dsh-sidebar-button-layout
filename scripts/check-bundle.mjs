import { readFile } from 'node:fs/promises'

const client = await readFile(new URL('../lib/client.js', import.meta.url), 'utf8')
const host = await readFile(new URL('../lib/index.js', import.meta.url), 'utf8')

const failures = []

if (
  !/window\.__ModuleLoader__\.load\s*\(\s*\{\s*id:\s*["']dsh-sidebar-button-layout["']/.test(
    client,
  )
) {
  failures.push('client bundle does not register the package id with __ModuleLoader__')
}
if (!/factory:\s*\(require\)\s*=>\s*\{/.test(client)) {
  failures.push('client bundle does not expose the DSH closure factory')
}
if (!/return module\.exports;\s*\}\s*\}\s*\);?\s*$/.test(client)) {
  failures.push('client bundle does not return its CommonJS exports')
}
if (!host.includes('dsh-sidebar-button-layout')) {
  failures.push('host bundle does not contain the settings namespace')
}

if (failures.length > 0) {
  for (const failure of failures) console.error(`- ${failure}`)
  process.exitCode = 1
} else {
  console.log('Host and client bundle shapes are valid.')
}
