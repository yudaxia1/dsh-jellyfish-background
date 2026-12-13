// Commit the built packages, then run node scripts/market-index.mjs <full SHA> > index.json
import { execFileSync } from 'node:child_process'

const commit = process.argv[2]
if (process.argv.length !== 3 || !/^[0-9a-f]{40}$/.test(commit)) {
  throw new Error('Usage: node scripts/market-index.mjs <full lowercase commit SHA>')
}

// Read every input, including the previous index, from the same Git snapshot.
// Git paths always use forward slashes, including on Windows.
const git = (...args) => execFileSync('git', args, { cwd: new URL('../', import.meta.url), maxBuffer: 128 * 1024 * 1024 })
const readJSON = file => JSON.parse(git('show', `${commit}:${file}`).toString('utf8'))
const files = git('ls-tree', '-r', '--name-only', '-z', commit, '--', 'dist', 'index.json').toString('utf8').split('\0')
const previous = files.includes('index.json') ? readJSON('index.json') : { format: 1, plugins: [] }
if (previous.format !== 1) throw new Error('Expected a DSH format 1 index')
const published = new Map(previous.plugins.map(plugin => [plugin.name, plugin.versions]))
const publishTimestamp = Number(git('show', '-s', '--format=%ct', commit).toString('ascii').trim())
const categories = Object.create(null)
const labels = Object.create(null)

function bilingual(text, field) {
  if (!text?.zh?.trim() || !text?.en?.trim()) throw new Error(`Missing Chinese or English text for ${field}`)
  return { zh: text.zh, en: text.en }
}

function declare(group, entries) {
  for (const [id, text] of Object.entries(entries)) {
    const title = bilingual(text, id)
    const old = group[id]?.title
    if (!id || old && (old.zh !== title.zh || old.en !== title.en)) {
      throw new Error(`Empty or conflicting market category or label ID: ${id}`)
    }
    group[id] = { title }
  }
  return Object.keys(entries)
}

function releaseHistory(name, release) {
  const history = published.get(name) ?? []
  const existing = history.find(item => item.version === release.version)
  if (!existing) return [release, ...history]

  // A published version is immutable. Other themes and gallery assets can change independently.
  const { source } = existing
  if (source?.type !== 'git' || !/^[0-9a-f]{40}$/.test(source.commit) ||
      source.path !== release.source.path || existing.engines?.dsh !== release.engines.dsh ||
      !git('rev-parse', `${source.commit}:${source.path}`).equals(git('rev-parse', `${commit}:${source.path}`))) {
    throw new Error(`${name}@${release.version} has changed. Bump its version before publishing.`)
  }
  return history
}

const plugins = []
const names = new Set()
for (const file of files) {
  const match = /^dist\/([^/]+)\/package\.json$/.exec(file)
  if (!match) continue
  const slug = match[1]
  if (!/^[a-z0-9][a-z0-9._+-]*$/.test(slug)) throw new Error(`Invalid theme directory: ${slug}`)
  const { name, version, engines, dsh, repository, homepage } = readJSON(file)
  if (!name || !version || !engines?.dsh || !dsh?.bundle || names.has(name)) {
    throw new Error(`${file} must declare a unique name, version, engines.dsh and dsh.bundle`)
  }
  names.add(name)
  const url = (repository?.url ?? repository ?? '').replace(/^git\+/, '').replace(/\.git$/, '')
  if (!url.startsWith('https://')) throw new Error(`Expected HTTPS repository URL in ${file}`)
  const meta = readJSON(`plugins/${slug}/market.json`)
  const category = declare(categories, meta.category)
  if (category.length !== 1) throw new Error(`Specify one category for ${slug}`)
  const icon = git('show', `${commit}:plugins/${slug}/assets/icon.svg`)
  if (icon.length === 0 || icon.length > 32 * 1024) throw new Error(`Invalid inline icon size for ${slug}`)
  plugins.push({
    name,
    title: bilingual(meta.title, slug),
    description: bilingual(meta.description, slug),
    icon: `data:image/svg+xml;base64,${icon.toString('base64')}`,
    author: meta.author,
    homepage: homepage ?? `${url}/tree/main/plugins/${slug}#readme`,
    repository: { url, directory: `plugins/${slug}` },
    metadata: { category: category[0], labels: declare(labels, meta.labels ?? {}), keywords: meta.keywords },
    versions: releaseHistory(name, {
      version,
      publishTimestamp,
      source: { type: 'git', url, commit, path: `dist/${slug}` },
      engines: { dsh: engines.dsh },
    }),
  })
}
if (!plugins.length) throw new Error('No dist/<slug>/package.json files found in this commit')

const index = {
  format: 1,
  title: { zh: 'DSH 像素主题', en: 'DSH Pixel Themes' },
  metadata: { categories, labels },
  plugins,
}

process.stdout.write(JSON.stringify(index, null, 2) + '\n')
