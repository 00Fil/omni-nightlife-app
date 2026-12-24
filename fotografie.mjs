/**
 * Apre l'app su un simulatore per ogni famiglia di schermi Apple e ne tiene la fotografia. Se l'app si chiude da sola
 * accanto alla fotografia restano il suo registro e il rapporto del sistema, e il programma termina con un errore.
 */
import { execFileSync } from 'node:child_process'
import { copyFileSync, mkdirSync, readdirSync, statSync } from 'node:fs'
import { homedir } from 'node:os'
import { join, resolve } from 'node:path'

const id = 'app.omni.nightlife'
const built = 'src-tauri/gen/apple/build/arm64-sim'
const kept = resolve('fotografie')
const reports = join(homedir(), 'Library/Logs/DiagnosticReports')
/** Di ogni famiglia basta un dispositivo: il primo che il simulatore conosce, con il sistema più recente. */
const families = [
  ['iphone', /^iPhone (SE|\d+e)\b/, /^iPhone \d+$/],
  ['iphone-pro-max', /^iPhone .*Pro Max$/, /^iPhone .*(Plus|Pro)$/],
  ['iphone-duo', /^iPhone Duo/],
  ['ipad-mini', /^iPad mini/],
  ['ipad', /^iPad Pro 13/, /^iPad Pro/, /^iPad/],
]

const simctl = (...parts) => execFileSync('xcrun', ['simctl', ...parts], { encoding: 'utf8', timeout: 300_000 })
const wait = (ms) => new Promise((done) => setTimeout(done, ms))
const version = (runtime) => Number((/iOS-(\d+)-(\d+)/.exec(runtime) ?? []).slice(1).join('.') || 0)
const files = (folder) => {
  try {
    return readdirSync(folder)
  } catch {
    return []
  }
}
const alive = (pid) => {
  try {
    process.kill(pid, 0)
    return true
  } catch {
    return false
  }
}

mkdirSync(kept, { recursive: true })
const app = join(built, files(built).find((name) => name.endsWith('.app')) ?? 'manca')
const devices = Object.entries(JSON.parse(simctl('list', 'devices', 'available', '--json')).devices)
  .filter(([runtime]) => version(runtime))
  .sort(([a], [b]) => version(b) - version(a))
  .flatMap(([runtime, list]) => list.map((device) => ({ ...device, system: version(runtime) })))

const failed = []
for (const [name, ...tastes] of families) {
  const device = tastes.map((taste) => devices.find((one) => taste.test(one.name))).find(Boolean)
  if (!device) {
    console.log(`${name}: nessun simulatore`)
    continue
  }
  const { udid } = device
  console.log(`${name}: ${device.name}, iOS ${device.system}`)
  const began = Date.now()
  try {
    simctl('bootstatus', udid, '-b')
    simctl('ui', udid, 'appearance', 'dark')
    simctl('install', udid, app)
    const launched = simctl('launch', `--stderr=${join(kept, name + '.txt')}`, udid, id)
    const pid = Number(launched.trim().split(': ').at(-1))
    await wait(15_000)
    simctl('io', udid, 'screenshot', join(kept, name + '.png'))
    if (!alive(pid)) throw new Error("l'app si è chiusa da sola")
  } catch (problem) {
    failed.push(name)
    const said = String(problem.stderr || problem.message).trim()
    console.log(`::error::${name}: ${said.replaceAll('\n', '%0A')}`)
    for (const report of files(reports).filter((file) => /omni/i.test(file)))
      if (statSync(join(reports, report)).mtimeMs >= began)
        copyFileSync(join(reports, report), join(kept, report))
  }
  try {
    simctl('shutdown', udid)
  } catch {
    // Si è già spento da solo.
  }
}
process.exit(failed.length ? 1 : 0)
