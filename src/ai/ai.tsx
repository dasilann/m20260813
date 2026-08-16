import { GoogleGenerativeAI } from '@google/generative-ai'

//const apiKey = import.meta.env.VITE_GEMINI_API_KEY
const apiKey = "AQ.Ab8RN6Jw_XQxcnk8PvzICllWoKu6CkZAQ95jnSiX1TVETgjywQ" // import.meta.env.VITE_GEMINI_API_KEY

const genAI = new GoogleGenerativeAI(apiKey)

export const model = genAI.getGenerativeModel({
  model: 'gemini-2.5-flash-lite',
})
export default genAI
