import { Hono } from 'hono'
import { serve } from '@hono/node-server'
import { db } from './db.ts'

const app = new Hono()

app.get('/api/state', (c) => {
  const characters = db.prepare('SELECT * FROM characters').all()
  const settings = db.prepare('SELECT * FROM settings WHERE id = 1').get()
  return c.json({ characters, settings })
})

app.put('/api/characters/:id', async (c) => {
  const id = Number(c.req.param('id'))
  const body = await c.req.json<{ isExcluded: boolean }>()
  db.prepare('UPDATE characters SET is_excluded = ? WHERE id = ?').run(body.isExcluded ? 1 : 0, id)
  const character = db.prepare('SELECT * FROM characters WHERE id = ?').get(id)
  return c.json(character)
})

app.post('/api/characters/reset', (c) => {
  db.exec('UPDATE characters SET is_excluded = 0')
  const characters = db.prepare('SELECT * FROM characters').all()
  return c.json(characters)
})

app.put('/api/settings', async (c) => {
  const body = await c.req.json<{ excludeAfterSpin: boolean }>()
  db.prepare('UPDATE settings SET exclude_after_spin = ? WHERE id = 1').run(body.excludeAfterSpin ? 1 : 0)
  const settings = db.prepare('SELECT * FROM settings WHERE id = 1').get()
  return c.json(settings)
})

serve({ fetch: app.fetch, port: 3000 })
console.log('サーバー起動：http://localhost:3000')