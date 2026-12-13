// Compile in an installed DSH checkout so the runtime's shared modules stay external.
import { execFileSync } from 'node:child_process'
import { copyFileSync, cpSync, existsSync, lstatSync, mkdirSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs'
import { basename, dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../', import.meta.url))
const [slug, checkout = process.env.DSH_ROOT, mode] = process.argv.slice(2)
if (!slug || !/^[a-z0-9][a-z0-9-]*$/.test(slug) || !checkout || mode && mode !== '--stage') {
  throw Error('Usage: npm run build -- <plugin> <DSH checkout> [--stage]')
}
const dsh = resolve(checkout)
const plugin = join(root, 'plugins', slug)
const json = file => JSON.parse(readFileSync(file, 'utf8'))
const pkg = json(join(plugin, 'package.json'))
const workspace = json(join(plugin, 'dsh-workspace.json'))
if (!/^[a-z0-9][a-z0-9-]+$/.test(pkg.name) || !existsSync(join(dsh, 'packages/client/tsdown.client.ts'))) {
  throw Error('Check the package name and the DSH checkout')
}
const stage = join(dsh, 'packages/client', pkg.name)
const marker = join(stage, '.pixel-theme-build')
const stageInfo = lstatSync(stage, { throwIfNoEntry: false })
if (stageInfo) {
  const markerInfo = lstatSync(marker, { throwIfNoEntry: false })
  if (!stageInfo.isDirectory() || stageInfo.isSymbolicLink()
      || !markerInfo?.isFile() || markerInfo.isSymbolicLink()
      || readFileSync(marker, 'utf8') !== slug) {
    throw Error('Refusing to replace an unowned build directory: ' + stage)
  }
}
mkdirSync(stage, { recursive: true })
writeFileSync(marker, slug)
const stagedSource = join(stage, 'src')
const sourceInfo = lstatSync(stagedSource, { throwIfNoEntry: false })
if (sourceInfo) {
  if (!sourceInfo.isDirectory() || sourceInfo.isSymbolicLink()) {
    throw Error('Refusing to clean source outside the managed build directory: ' + stagedSource)
  }
  const resolvedStage = realpathSync(stage)
  const resolvedSource = realpathSync(stagedSource)
  if (dirname(resolvedStage) !== realpathSync(join(dsh, 'packages/client'))
      || basename(resolvedStage) !== pkg.name || dirname(resolvedSource) !== resolvedStage
      || basename(resolvedSource) !== 'src') {
    throw Error('Refusing to clean source outside the managed build directory: ' + stagedSource)
  }
  // Only generated sources are replaced; preserve the stage's other files and build outputs.
  rmSync(stagedSource, { recursive: true })
}
cpSync(join(plugin, 'src'), stagedSource, { recursive: true })
for (const file of ['tsconfig.json', 'tsdown.config.ts', 'cordis.patch.yml']) {
  copyFileSync(join(plugin, file), join(stage, file))
}
writeFileSync(join(stage, 'package.json'), JSON.stringify({ ...pkg, ...workspace }, null, 2) + '\n')
if (mode === '--stage') {
  console.log('Staged', stage)
} else {
  const run = (...args) => execFileSync(process.execPath, args, { cwd: dsh, stdio: 'inherit' })
  run('--max-old-space-size=4096', 'node_modules/typescript/bin/tsc', '-b', join(stage, 'tsconfig.json'))
  run('node_modules/tsdown/dist/run.mjs', '--config-loader', 'native', '--config', join(stage, 'tsdown.config.ts'), '--env.DSH_BUILD_FACE', 'client')
  run(join(root, 'scripts/release.mjs'), slug, stage)
}
