import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import mongoose from 'mongoose'
import lichtjesRouter from './routes/lichtjes.js'
import { startLive } from './live.js'

const PORT = process.env.PORT || 3000
const CORS_ORIGIN = process.env.CORS_ORIGIN || 'http://localhost:5173'
const MONGODB_URI = process.env.MONGODB_URI

// Zonder database kan de server niets bewaren, dus stoppen we meteen.
if (!MONGODB_URI) {
  console.error('MONGODB_URI ontbreekt. Kopieer .env.example naar .env en vul het in.')
  process.exit(1)
}

const app = express()

// Alleen onze eigen frontend mag de backend aanroepen.
app.use(cors({ origin: CORS_ORIGIN }))
// Nodig om het { "droom": "thuis" } uit een POST te kunnen lezen.
app.use(express.json())

app.use('/lichtjes', lichtjesRouter)

// Eerst verbinden met MongoDB, daarna pas luisteren naar verzoeken.
try {
  await mongoose.connect(MONGODB_URI)
  console.log('Verbonden met MongoDB')
  const server = app.listen(PORT, () => console.log(`Server draait op http://localhost:${PORT}`))
  // De websockets delen de server met Express, zodat er maar één poort nodig is.
  startLive(server, CORS_ORIGIN)
} catch (error) {
  console.error('Kon niet verbinden met MongoDB:', error.message)
  process.exit(1)
}
