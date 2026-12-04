#!/usr/bin/env node
// Generate an image with Codex CLI (image_generation tool) and save it in the repo.
//
//   npm run gen:image -- "<mô tả ảnh>" <tên-file>[.png] [--ref ảnh.png]... [--dir thư-mục] [--raw]
//
//   --ref   Reference image(s) Codex should follow (style, character, layout). Repeatable.
//   --dir   Output folder, relative to the repo root. Default: apps/web/public/generated
//   --raw   Send the prompt as-is, without the house style below.
//
// Every image is logged in <dir>/manifest.json (file, prompt, refs, time) so it can be regenerated.
// Requires `codex login` (ChatGPT account). Each run uses the account's Codex quota.

import { spawn } from 'node:child_process'
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { basename, dirname, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const DEFAULT_DIR = 'apps/web/public/generated'
const TIMEOUT_MS = 5 * 60_000

// House style: matches the Barry PM design system. Skipped with --raw.
const HOUSE_STYLE =
  'Style: clean flat vector illustration, soft shading, bold simple shapes, no text or letters in the image, ' +
  'palette built around deep teal #0F766E and warm amber #D97706 accents on light neutral backgrounds.'

function usage(msg) {
  if (msg) console.error(`Lỗi: ${msg}\n`)
  console.error('Cách dùng: npm run gen:image -- "<mô tả ảnh>" <tên-file>[.png] [--ref ảnh.png]... [--dir thư-mục] [--raw]')
  process.exit(2)
}

function parseArgs(argv) {
  const opts = { refs: [], dir: DEFAULT_DIR, raw: false, positional: [] }
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i]
    if (a === '--ref') opts.refs.push(argv[++i] ?? usage('--ref cần đường dẫn ảnh'))
    else if (a === '--dir') opts.dir = argv[++i] ?? usage('--dir cần thư mục')
    else if (a === '--raw') opts.raw = true
    else if (a === '-h' || a === '--help') usage()
    else if (a.startsWith('--')) usage(`không hiểu tuỳ chọn ${a}`)
    else opts.positional.push(a)
  }
  const [prompt, name] = opts.positional
  if (!prompt || !name) usage('cần mô tả ảnh và tên file')
  const file = /\.(png|jpe?g|webp)$/i.test(name) ? name : `${name}.png`
  if (!/^[\w.-]+$/.test(file)) usage('tên file chỉ gồm chữ không dấu, số, -, _ và .')
  return { ...opts, prompt, file }
}

const q = (s) => `"${String(s).replace(/"/g, '\\"')}"`

function runCodex(args, stdin) {
  return new Promise((resolvePromise, reject) => {
    // codex is an npm .cmd shim on Windows, which needs a shell. Arguments are only
    // flags and quoted paths; the prompt goes through stdin, so it is never shell-parsed.
    const child = spawn(['codex', ...args].join(' '), { shell: true, stdio: ['pipe', 'pipe', 'pipe'] })
    let out = ''
    const timer = setTimeout(() => {
      child.kill()
      reject(new Error('Codex chạy quá 5 phút, đã dừng.'))
    }, TIMEOUT_MS)
    child.stdout.on('data', (d) => (out += d))
    child.stderr.on('data', (d) => (out += d))
    child.on('error', (e) => reject(new Error(`Không chạy được codex: ${e.message}. Đã cài Codex CLI chưa?`)))
    child.on('close', (code) => {
      clearTimeout(timer)
      code === 0 ? resolvePromise(out) : reject(new Error(`Codex thoát với mã ${code}.\n${out.slice(-1500)}`))
    })
    child.stdin.end(stdin)
  })
}

/** Newest image Codex wrote under ~/.codex/generated_images after `since`. */
function newestGenerated(since) {
  const base = join(process.env.CODEX_HOME ?? join(homedir(), '.codex'), 'generated_images')
  if (!existsSync(base)) return null
  let best = null
  const walk = (dir) => {
    for (const e of readdirSync(dir, { withFileTypes: true })) {
      const p = join(dir, e.name)
      if (e.isDirectory()) walk(p)
      else if (/\.(png|jpe?g|webp)$/i.test(e.name)) {
        const t = statSync(p).mtimeMs
        if (t >= since && (!best || t > best.t)) best = { p, t }
      }
    }
  }
  walk(base)
  return best?.p ?? null
}

function logManifest(dir, entry) {
  const path = join(dir, 'manifest.json')
  const list = existsSync(path) ? JSON.parse(readFileSync(path, 'utf8')) : []
  list.push(entry)
  writeFileSync(path, JSON.stringify(list, null, 2) + '\n')
}

async function main() {
  const opts = parseArgs(process.argv.slice(2))
  const outDir = resolve(ROOT, opts.dir)
  mkdirSync(outDir, { recursive: true })
  const target = join(outDir, opts.file)

  const refs = opts.refs.map((r) => {
    const p = resolve(process.cwd(), r)
    if (!existsSync(p)) usage(`không thấy ảnh tham chiếu ${r}`)
    return p
  })

  const prompt = [
    'Use your image generation tool to create exactly one image.',
    `Image: ${opts.prompt}`,
    opts.raw ? '' : HOUSE_STYLE,
    refs.length ? 'Follow the attached reference image(s) for style and subject.' : '',
    `Save the final image in the current directory as ${opts.file} (overwrite if it exists).`,
    'Do not create or modify any other file. Reply only with the saved file path.',
  ]
    .filter(Boolean)
    .join('\n')

  const args = ['exec', '--skip-git-repo-check', '--sandbox', 'workspace-write', '-C', q(outDir)]
  for (const r of refs) args.push('-i', q(r))
  args.push('-') // read prompt from stdin

  const started = Date.now()
  console.log(`Codex đang tạo ${opts.file}…`)
  await runCodex(args, prompt)

  // Codex usually copies the file itself; fall back to its image cache if it did not.
  if (!existsSync(target) || statSync(target).mtimeMs < started) {
    const cached = newestGenerated(started)
    if (!cached) throw new Error('Codex chạy xong nhưng không thấy ảnh nào được tạo.')
    copyFileSync(cached, target)
  }

  const rel = relative(ROOT, target).replace(/\\/g, '/')
  logManifest(outDir, {
    file: basename(target),
    prompt: opts.prompt,
    houseStyle: !opts.raw,
    refs: refs.map((r) => relative(ROOT, r).replace(/\\/g, '/')),
    createdAt: new Date().toISOString(),
    seconds: Math.round((Date.now() - started) / 1000),
  })
  console.log(`Đã lưu: ${rel}`)
}

main().catch((e) => {
  console.error(e.message)
  process.exit(1)
})
