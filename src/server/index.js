import express from 'express'
import dotenv from 'dotenv'
import bodyParser from 'body-parser'
import { GoogleGenerativeAI } from '@google/generative-ai'

dotenv.config()

const app = express()
app.use(bodyParser.json())

const apiKey = process.env.GEMINI_KEY
if (!apiKey) {
  console.warn('GEMINI_KEY not set. The /api/ask endpoint will fail without a key.')
}

const gen = new GoogleGenerativeAI(apiKey || '')
const model = gen.getGenerativeModel({ model: 'gemini-2.0-flash' })

app.post('/api/ask', async (req, res) => {
  try {
    const { prompt } = req.body
    if (!prompt) return res.status(400).json({ error: 'prompt required' })

    const result = await model.generateContent(prompt)
    const text = result.response?.text?.() ?? ''
    res.json({ text })
  } catch (err) {
    console.error(err)
    if (err && err.statusCode) {
      return res.status(err.statusCode).json({ error: err.message })
    }
    res.status(500).json({ error: 'server error' })
  }
})

const port = process.env.PORT || 3001
app.listen(port, () => console.log(`AI proxy listening on ${port}`))
