import { Hono } from 'hono'
import { TOOLS } from '@barry/shared'

type Env = {
  ASSETS: Fetcher
}

const app = new Hono<{ Bindings: Env }>().basePath('/api')

app.get('/health', (c) => c.json({ ok: true, service: 'barry-pm', time: new Date().toISOString() }))

app.get('/tools', (c) => c.json(TOOLS.map(({ id, label, required }) => ({ id, label, required }))))

export default app
