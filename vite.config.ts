import react from '@vitejs/plugin-react'
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs'
import type { IncomingMessage, ServerResponse } from 'node:http'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig, type Connect, type Plugin } from 'vite'

const ROOT = dirname(fileURLToPath(import.meta.url))
const MAX_BODY = 2 * 1024 * 1024

/**
 * Local data files, keyed by API name. The array key is required in each.
 * All live in data/ and are git-ignored: they hold your personal job search.
 * The pipeline is written by the agent; the app only reads it.
 */
const DATA_FILES = {
  pipeline: { file: resolve(ROOT, 'data/pipeline.json'), key: 'jobs', writable: false },
  applications: { file: resolve(ROOT, 'data/applications.json'), key: 'applications', writable: true },
  dismissed: { file: resolve(ROOT, 'data/dismissed.json'), key: 'dismissed', writable: true },
} as const

type DataName = keyof typeof DATA_FILES

function readData(name: DataName): string {
  const { file, key } = DATA_FILES[name]
  if (!existsSync(file)) return JSON.stringify({ [key]: [] })
  return readFileSync(file, 'utf8')
}

function writeData(name: DataName, json: unknown) {
  const { file } = DATA_FILES[name]
  mkdirSync(dirname(file), { recursive: true })
  const tmp = `${file}.tmp`
  writeFileSync(tmp, JSON.stringify(json, null, 2) + '\n')
  renameSync(tmp, file)
}

/**
 * Local-only API so the app can read and save files in data/.
 * GET /api/data/pipeline; GET/PUT /api/data/applications, /api/data/dismissed.
 * Runs with `npm run dev` and `npm run preview`; nothing is hosted.
 */
function dataApi(): Plugin {
  const handler: Connect.NextHandleFunction = (req: IncomingMessage, res: ServerResponse, next) => {
    const match = req.url?.match(/^\/api\/data\/([a-z]+)(\?.*)?$/)
    if (!match) return next()
    const name = match[1] as DataName
    if (!(name in DATA_FILES)) return next()
    // ?demo serves the samples (data/<name>.example.json) and never reads or writes your data.
    const demo = /[?&]demo(=|&|$)/.test(match[2] ?? '')

    res.setHeader('Content-Type', 'application/json')

    if (req.method === 'GET') {
      if (demo) {
        const sample = resolve(ROOT, `data/${name}.example.json`)
        res.end(existsSync(sample) ? readFileSync(sample, 'utf8') : JSON.stringify({ [DATA_FILES[name].key]: [] }))
        return
      }
      res.end(readData(name))
      return
    }

    if (req.method === 'PUT' && DATA_FILES[name].writable && !demo) {
      let size = 0
      const chunks: Buffer[] = []
      req.on('data', (c: Buffer) => {
        size += c.length
        if (size > MAX_BODY) req.destroy()
        else chunks.push(c)
      })
      req.on('end', () => {
        try {
          const body = JSON.parse(Buffer.concat(chunks).toString('utf8'))
          const { key } = DATA_FILES[name]
          if (!body || !Array.isArray(body[key])) throw new Error(`Expected { ${key}: [] }`)
          writeData(name, body)
          res.end(JSON.stringify({ ok: true }))
        } catch (err) {
          res.statusCode = 400
          res.end(JSON.stringify({ ok: false, error: String(err) }))
        }
      })
      return
    }

    res.statusCode = 405
    res.end(JSON.stringify({ ok: false }))
  }

  return {
    name: 'data-api',
    configureServer(server) {
      server.middlewares.use(handler)
    },
    configurePreviewServer(server) {
      server.middlewares.use(handler)
    },
  }
}

// Relative base so the build works from any path.
export default defineConfig({
  base: './',
  plugins: [react(), dataApi()],
  server: { watch: { ignored: ['**/data/**'] } },
})
