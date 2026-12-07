import { Hono } from 'hono'
import { serve } from '@hono/node-server'

const app = new Hono()

app.get('/api/hello', (c) => {
    return c.json({ message: 'こんにちは' })
})

serve({ fetch: app.fetch, port: 3000 })
console.log('サーバー起動：http://localhost:3000')