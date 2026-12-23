import { Router } from 'express'
import Lichtje, { DROMEN, AFLOPEN } from '../models/Lichtje.js'

// Maximaal aantal lichtjes dat we naar de zee sturen (desktop).
const MAX_LICHTJES = 500

// De server kiest de afloop, nooit de browser. Nu hebben alle afloopen
// dezelfde kans. Willen we dat later aanpassen, dan doen we dat alleen hier.
function kiesAfloop() {
  const index = Math.floor(Math.random() * AFLOPEN.length)
  return AFLOPEN[index]
}

const router = Router()

// GET /lichtjes: de laatste lichtjes voor de zee, nieuwste eerst
router.get('/', async (req, res) => {
  const lichtjes = await Lichtje.find().sort({ tijd: -1 }).limit(MAX_LICHTJES)
  res.json(lichtjes)
})

// POST /lichtjes: een droom komt binnen, de server kiest de afloop en slaat op
router.post('/', async (req, res) => {
  const droom = req.body?.droom

  if (!DROMEN.includes(droom)) {
    return res.status(400).json({
      fout: `droom moet een van deze zijn: ${DROMEN.join(', ')}`,
    })
  }

  const lichtje = await Lichtje.create({ droom, afloop: kiesAfloop() })
  res.status(201).json(lichtje)
})

export default router
