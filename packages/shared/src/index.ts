// Types and constants shared by web, api and agent.

export type JobType = 'tool.check' | 'tool.install' | 'tool.login' | 'rea.analyze' | 'image.generate'
export type JobStatus = 'queued' | 'running' | 'done' | 'failed' | 'cancelled'

export interface Job {
  id: string
  type: JobType
  status: JobStatus
  projectId?: string
  payload: Record<string, unknown>
  result?: Record<string, unknown>
  createdAt: string
  updatedAt: string
}

export interface ToolSpec {
  id: string
  label: string
  /** Command used to check the installed version. */
  check: string[]
  /** Install command on Windows (winget/npm), if automatic install is supported. */
  install?: string[]
  /** Interactive login command, opened in a terminal window. */
  login?: string[]
  required: boolean
}

export const TOOLS: ToolSpec[] = [
  { id: 'node', label: 'Node.js', check: ['node', '--version'], required: true },
  { id: 'git', label: 'Git', check: ['git', '--version'], required: true },
  {
    id: 'claude',
    label: 'Claude CLI',
    check: ['claude', '--version'],
    install: ['winget', 'install', '--id', 'Anthropic.ClaudeCode', '-e'],
    login: ['claude', '/login'],
    required: true,
  },
  {
    id: 'codex',
    label: 'Codex CLI',
    check: ['codex', '--version'],
    install: ['npm', 'install', '-g', '@openai/codex'],
    login: ['codex', 'login'],
    required: true,
  },
  {
    id: 'java',
    label: 'Java (JDK)',
    check: ['java', '-version'],
    install: ['winget', 'install', '--id', 'EclipseAdoptium.Temurin.21.JDK', '-e'],
    required: true,
  },
  { id: 'jadx', label: 'JADX', check: ['jadx', '--version'], required: true },
  { id: 'apktool', label: 'Apktool', check: ['apktool', '--version'], required: true },
  { id: 'adb', label: 'ADB', check: ['adb', '--version'], required: false },
]
