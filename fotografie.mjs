/**
 * Apre l'app su un simulatore di Apple e ne tiene la fotografia: node fotografie.mjs FAMIGLIA CARTELLA. Se l'app si
 * chiude da sola, accanto alla fotografia restano il suo registro e il rapporto del sistema.
 */
import { execFileSync } from 'node:child_process'
import { copyFileSync, mkdirSync, readdirSync, readFileSync, renameSync, rmSync, statSync } from 'node:fs'
import { homedir } from 'node:os'
import { join, resolve } from 'node:path'
import { inflateSync } from 'node:zlib'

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

/** Uno schermo spento dà una fotografia di un colore solo: dentro ha una manciata di valori diversi. */
function blank(path) {
  const file = readFileSync(path)
  const parts = []
  for (let at = 8; at < file.length; at += file.readUInt32BE(at) + 12)
    if (file.toString('latin1', at + 4, at + 8) === 'IDAT')
      parts.push(file.subarray(at + 8, at + 8 + file.readUInt32BE(at)))
  return new Set(inflateSync(Buffer.concat(parts))).size < 9
}

/** Un pieghevole ha due schermi, e il simulatore vuole sapere quale. Resta la fotografia di quello acceso. */
function photograph(udid) {
  try {
    simctl('io', udid, 'screenshot', join(kept, family + '.png'))
  } catch (problem) {
    const displays = new Set(
      [...String(problem.stderr).matchAll(/--display=(\d+)/g)].map(([, number]) => number),
    )
    if (!displays.size) throw problem
    const shots = [...displays].map((display) => {
      const path = join(kept, `${family}-${display}.png`)
      simctl('io', udid, 'screenshot', `--display=${display}`, path)
      return path
    })
    const on = shots.filter((path) => !blank(path))
    if (on.length !== 1) return
    for (const path of shots) if (path !== on[0]) rmSync(path)
    renameSync(on[0], join(kept, family + '.png'))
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
