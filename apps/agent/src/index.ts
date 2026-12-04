// Barry PM local Agent Runner.
// Phase 0: `doctor` checks the tools REA and image generation need.
// Phase 4: long-poll jobs from the API and run them.
import { spawnSync } from 'node:child_process'
import { TOOLS, type ToolSpec } from '@barry/shared'

export interface ToolStatus {
  id: string
  label: string
  installed: boolean
  version?: string
  required: boolean
}

export function checkTool(tool: ToolSpec): ToolStatus {
  // shell: true so Windows resolves .cmd/.bat shims (npm globals, scoop).
  const r = spawnSync(tool.check.join(' '), { encoding: 'utf8', shell: true, timeout: 15_000 })
  // `java -version` prints to stderr.
  const out = `${r.stdout ?? ''}${r.stderr ?? ''}`.trim().split(/\r?\n/)[0]
  const installed = r.status === 0 && out.length > 0
  return { id: tool.id, label: tool.label, required: tool.required, installed, version: installed ? out : undefined }
}

function doctor() {
  const rows = TOOLS.map(checkTool)
  for (const r of rows) {
    const mark = r.installed ? 'OK ' : r.required ? 'MISSING' : 'optional'
    console.log(`${mark.padEnd(8)} ${r.label.padEnd(12)} ${r.version ?? ''}`)
  }
  const missing = rows.filter((r) => r.required && !r.installed)
  if (missing.length) {
    console.log(`\nThiếu: ${missing.map((m) => m.label).join(', ')}`)
    process.exitCode = 1
  } else {
    console.log('\nĐủ công cụ.')
  }
}

const cmd = process.argv[2] ?? 'doctor'
if (cmd === 'doctor') doctor()
else console.log(`Lệnh chưa hỗ trợ: ${cmd}`)
