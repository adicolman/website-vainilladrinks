// Captura pantallas de la app vía CDP (Chrome headless + WebSocket nativo de Node).
// Uso: node scripts/capturar.mjs <url> <salida.png> [js-previo] [ancho] [alto]
//
// Notas:
// - Perfil único por ejecución: con perfil reutilizado, Chrome restaura pestañas
//   viejas y la captura puede salir de la pestaña equivocada.
// - Se mata toda instancia previa con el puerto 9333 antes de levantar la nueva.
const [, , url, salida, jsRaw = '-', ancho = '1440', alto = '2000'] = process.argv
// PowerShell puede eliminar el argumento vacío ""; '-' significa "sin JS previo".
const jsPrevio = jsRaw === '-' || jsRaw === '""' ? '' : jsRaw

const { spawn, execSync } = await import('node:child_process')
const { writeFileSync } = await import('node:fs')

const chrome = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
const dir = process.env.TEMP + '\\vainilla-cdp-' + Date.now()
const args = [
  '--headless=new',
  '--disable-gpu',
  '--hide-scrollbars',
  '--force-device-scale-factor=1',
  '--window-size=' + ancho + ',' + alto,
  '--remote-debugging-port=9333',
  '--user-data-dir=' + dir,
  'about:blank',
]

// Cerrar instancias previas (aunque haya quedado una colgada del puerto 9333).
try {
  execSync(
    'powershell -NoProfile -Command "Get-CimInstance Win32_Process -Filter \\"Name=\'chrome.exe\'\\" | Where-Object { $_.CommandLine -like \'*vainilla-cdp*\' } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }"',
    { stdio: 'ignore' }
  )
} catch {
  /* no había instancias previas */
}
await new Promise((res) => setTimeout(res, 800))

const child = spawn(chrome, args, { stdio: 'ignore' })

async function esperarDebugger() {
  for (let i = 0; i < 60; i++) {
    try {
      const r = await fetch('http://127.0.0.1:9333/json/version')
      if (r.ok) return
    } catch {
      /* aún no levantó */
    }
    await new Promise((res) => setTimeout(res, 200))
  }
  throw new Error('Chrome CDP no respondió')
}

await esperarDebugger()

const lista = await (await fetch('http://127.0.0.1:9333/json/list')).json()
console.log(
  'targets:',
  lista.map((t) => `${t.type}=${t.url}`).join(' | ').slice(0, 300)
)
const paginas = lista.filter((t) => t.type === 'page')
if (paginas.length !== 1) console.log('avisos: pestañas =', paginas.length)
const target = paginas[0]

const ws = new WebSocket(target.webSocketDebuggerUrl)
let id = 0
const pendientes = new Map()
ws.addEventListener('message', (ev) => {
  const msg = JSON.parse(ev.data)
  if (msg.id && pendientes.has(msg.id)) {
    pendientes.get(msg.id)(msg)
    pendientes.delete(msg.id)
  }
})
await new Promise((res, rej) => {
  ws.addEventListener('open', res)
  ws.addEventListener('error', rej)
})

function enviar(method, params = {}) {
  const mid = ++id
  ws.send(JSON.stringify({ id: mid, method, params }))
  return new Promise((res) => pendientes.set(mid, res))
}

await enviar('Page.enable')
await enviar('Emulation.setDeviceMetricsOverride', {
  width: Number(ancho),
  height: Number(alto),
  deviceScaleFactor: 1,
  mobile: Number(ancho) < 500,
})
await enviar('Page.bringToFront')
await enviar('Page.navigate', { url })
await new Promise((res) => setTimeout(res, 2500))

// Diagnóstico: qué ve realmente el DOM de este target.
const dom = await enviar('Runtime.evaluate', {
  expression: 'location.pathname + " :: " + (document.querySelector("h1")?.textContent || "sin-h1")',
  returnByValue: true,
})
console.log('dom ->', dom.result?.result?.value)

let verificado = ''
if (jsPrevio) {
  const r = await enviar('Runtime.evaluate', {
    expression: `(async () => { ${jsPrevio} })()`,
    awaitPromise: true,
    returnByValue: true,
  })
  verificado = String(r.result?.result?.value ?? JSON.stringify(r.result))
  console.log('js ->', verificado)
  await new Promise((res) => setTimeout(res, 800))
}

// Toma de calentamiento: el primer frame tras navegar puede venir viejo.
await enviar('Page.captureScreenshot', { format: 'png' })
await new Promise((res) => setTimeout(res, 400))

// Verificación de integridad: la URL evaluada y la capturada deben coincidir.
const loc = await enviar('Runtime.evaluate', {
  expression: 'location.href',
  returnByValue: true,
})
console.log('url ->', loc.result?.result?.value)

const shot = await enviar('Page.captureScreenshot', {
  format: 'png',
  clip: { x: 0, y: 0, width: Number(ancho), height: Number(alto), scale: 1 },
  captureBeyondViewport: Number(alto) > 2000,
})
if (!shot.result?.data) {
  console.error('captura fallida:', JSON.stringify(shot).slice(0, 300))
  process.exit(1)
}
writeFileSync(salida, Buffer.from(shot.result.data, 'base64'))
console.log('guardado:', salida)

ws.close()
child.kill()
process.exit(0)
