import { execFileSync } from 'node:child_process'
import { existsSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')

if (!existsSync(join(dist, 'index.html'))) {
  console.error('dist/index.html puuttuu. Aja ensin: npm run build')
  process.exit(1)
}

const git = (cwd, args, options = {}) =>
  execFileSync('git', args, { cwd, stdio: 'inherit', ...options })

const remote = execFileSync('git', ['remote', 'get-url', 'origin'], {
  cwd: root,
  encoding: 'utf8',
}).trim()

writeFileSync(join(dist, '.nojekyll'), '')

git(dist, ['init', '-b', 'gh-pages'])
git(dist, ['config', 'user.name', 'Avuxi deploy'])
git(dist, ['config', 'user.email', 'deploy@avuxi.fi'])
git(dist, ['add', '-A'])
git(dist, ['commit', '-m', 'Deploy site'])
git(dist, ['push', '--force', remote, 'HEAD:gh-pages'])
