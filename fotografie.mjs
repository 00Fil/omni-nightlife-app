/**
 * Apre l'app su un simulatore di Apple e ne tiene la fotografia: node fotografie.mjs FAMIGLIA CARTELLA. Se l'app si
 * chiude da sola, accanto alla fotografia restano il suo registro e il rapporto del sistema.
 */
import { execFileSync } from 'node:child_process'
import { copyFileSync, mkdirSync, readdirSync, statSync } from 'node:fs'
import { homedir } from 'node:os'
import { join, resolve } from 'node:path'

const id = 'app.omni.nightlife'
const kept = resolve('fotografie')
const reports = join(homedir(), 'Library/Logs/DiagnosticReports')
/** Di ogni famiglia il primo dispositivo che il simulatore conosce, con il sistema più recente. */
const families = {
  iphone: [/^iPhone (SE|\d+e)\b/, /^iPhone \d+$/],
  'iphone-pro-max': [/^iPhone .*Pro Max$/, /^iPhone .*(Plus|Pro)$/],
  'iphone-duo': [/^iPhone Duo/],
  'ipad-mini': [/^iPad mini/],
  'ipad-pro': [/^iPad Pro 13/, /^iPad Pro/, /^iPad/],
}

const [family, folder] = process.argv.slice(2)
const began = Date.now()
const wait = (ms) => new Promise((done) => setTimeout(done, ms))
/** Un Mac virtuale è lento: ogni comando ha tutto il tempo che gli serve, e si vede quanto ne ha usato. */
function simctl(...parts) {
  const from = Date.now()
  const text = execFileSync('xcrun', ['simctl', ...parts], { encoding: 'utf8', timeout: 600_000 })
  if (parts[0] !== 'list') console.log(`${parts[0]}: ${Math.round((Date.now() - from) / 1000)} s`)
  return text
}
const version = (runtime) => Number((/iOS-(\d+)-(\d+)/.exec(runtime) ?? []).slice(1).join('.') || 0)
const files = (path) => {
  try {
    return readdirSync(path)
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

/** Un pieghevole ha due schermi, e il simulatore vuole sapere quale: allora una fotografia per ciascuno. */
function photograph(udid) {
  try {
    simctl('io', udid, 'screenshot', join(kept, family + '.png'))
  } catch (problem) {
    const displays = new Set(
      [...String(problem.stderr).matchAll(/--display=(\d+)/g)].map(([, number]) => number),
    )
    if (!displays.size) throw problem
    for (const display of displays)
      simctl('io', udid, 'screenshot', `--display=${display}`, join(kept, `${family}-${display}.png`))
  }
}

const devices = Object.entries(JSON.parse(simctl('list', 'devices', 'available', '--json')).devices)
  .filter(([runtime]) => version(runtime))
  .sort(([a], [b]) => version(b) - version(a))
  .flatMap(([runtime, list]) => list.map((device) => ({ ...device, system: version(runtime) })))
const device = families[family].map((taste) => devices.find((one) => taste.test(one.name))).find(Boolean)
if (!device) {
  console.log(`::warning::Nessun simulatore per ${family}`)
  process.exit(0)
}
console.log(`${device.name}, iOS ${device.system}`)
mkdirSync(kept, { recursive: true })
try {
  const { udid } = device
  simctl('bootstatus', udid, '-b')
  simctl('install', udid, join(folder, files(folder).find((name) => name.endsWith('.app')) ?? 'manca'))
  const launched = simctl('launch', `--stderr=${join(kept, family + '.txt')}`, udid, id)
  const pid = Number(launched.trim().split(': ').at(-1))
  await wait(25_000)
  photograph(udid)
  if (!alive(pid)) throw new Error("l'app si è chiusa da sola")
} catch (problem) {
  const said = String(problem.stderr || problem.message).trim()
  console.log(`::error::${device.name}: ${said.replaceAll('\n', '%0A')}`)
  for (const report of files(reports).filter((name) => /omni/i.test(name)))
    if (statSync(join(reports, report)).mtimeMs >= began)
      copyFileSync(join(reports, report), join(kept, report))
  process.exit(1)
}
