// Stage the two DSH entry points for both the marketplace and the online .tgz.
import { execFileSync } from 'node:child_process'
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../', import.meta.url))
const [slug, directory] = process.argv.slice(2)
if (!slug || !/^[a-z0-9][a-z0-9-]*$/.test(slug) || !directory) {
  throw Error('Usage: node scripts/release.mjs <plugin> <compiled package directory>')
}
const built = resolve(directory)
const plugin = join(root, 'plugins', slug)
const output = join(root, 'dist', slug)
const read = path => readFileSync(path, 'utf8')
const manifest = JSON.parse(read(join(plugin, 'package.json')))
const source = JSON.parse(read(join(built, 'package.json')))
if (source.name !== manifest.name || source.version !== manifest.version) throw Error('Build version mismatch')
delete manifest.devDependencies
delete manifest.scripts
delete manifest.types
for (const key of ['.', './client']) manifest.exports[key] = manifest.exports[key].default
manifest.files = ['lib/index.js', 'lib/client.js', 'cordis.patch.yml', 'LICENSE']

mkdirSync(join(output, 'lib'), { recursive: true })
for (const entry of ['lib/index.js', 'lib/client.js']) {
  // Avoid exposing absolute build paths or linking to unpublished source maps.
  const code = read(join(built, entry)).replace(/^\s*\/\/#(?:end)?region.*$|^\/\/# sourceMappingURL=.*$/gm, '')
  if (entry === 'lib/client.js' && !code.includes('window.__ModuleLoader__.load(')) throw Error('Invalid client bundle')
  writeFileSync(join(output, entry), code.trim() + '\n')
}
copyFileSync(join(plugin, 'cordis.patch.yml'), join(output, 'cordis.patch.yml'))
copyFileSync(join(root, 'LICENSE'), join(output, 'LICENSE'))
writeFileSync(join(output, 'package.json'), JSON.stringify(manifest, null, 2) + '\n')
const args = ['pack', '--ignore-scripts', '--pack-destination', '..']
if (process.env.npm_execpath?.endsWith('npm-cli.js')) {
  execFileSync(process.execPath, [process.env.npm_execpath, ...args], { cwd: output, stdio: 'inherit' })
} else {
  execFileSync('npm', args, { cwd: output, stdio: 'inherit', shell: process.platform === 'win32' })
}
