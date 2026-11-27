import { spawnSync } from 'node:child_process'
import { cp, mkdir, readdir } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const mobileBundle = resolve(projectRoot, '..', 'VESILA Mobile', 'app/src/main/assets/www')
const build = spawnSync('npm', ['run', 'build'], {
  cwd: projectRoot,
  stdio: 'inherit',
  shell: process.platform === 'win32'
})

if (build.status !== 0) process.exit(build.status ?? 1)

await mkdir(mobileBundle, { recursive: true })
const entries = await readdir(resolve(projectRoot, 'dist'))
for (const entry of entries) {
  await cp(resolve(projectRoot, 'dist', entry), resolve(mobileBundle, entry), { recursive: true })
}
console.log(`Synced production Web assets to ${mobileBundle}`)
