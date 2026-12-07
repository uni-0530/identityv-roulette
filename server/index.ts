import { Hono } from 'hono'
import { serve } from '@hono/node-server'
import { db } from './db.ts'

const app = new Hono()

app.get('/api/state', (c) => {
  const characters = db.prepare('SELECT * FROM characters').all()
  const settings = db.prepare('SELECT * FROM settings WHERE id = 1').get()
  return c.json({ characters, settings })
})

serve({ fetch: app.fetch, port: 3000 })
console.log('サーバー起動：http://localhost:3000')