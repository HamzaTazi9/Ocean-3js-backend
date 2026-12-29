import { Router } from 'express'
import Lichtje, { DROMEN, AFLOPEN } from '../models/Lichtje.js'
import { stuurNieuwLichtje } from '../live.js'

// Maximaal aantal lichtjes dat we naar de zee sturen (desktop).
const MAX_LICHTJES = 500

// De server kiest de afloop, nooit de browser. Nu hebben alle afloopen
// dezelfde kans. Willen we dat later aanpassen, dan doen we dat alleen hier.
function kiesAfloop() {
  const index = Math.floor(Math.random() * AFLOPEN.length)
  return AFLOPEN[index]
}

// Een telling die op 0 begint: { totaal: 0, arrives: 0, sentBack: 0, goesOut: 0 }
function maakTelling() {
  const telling = { totaal: 0 }
  for (const afloop of AFLOPEN) telling[afloop] = 0
  return telling
}

const router = Router()

// GET /lichtjes: de laatste lichtjes voor de zee, nieuwste eerst
router.get('/', async (req, res) => {
  const lichtjes = await Lichtje.find().sort({ tijd: -1 }).limit(MAX_LICHTJES)
  res.json(lichtjes)
})

// GET /lichtjes/stats: hoeveel lichtjes er zijn, per droom en per afloop
router.get('/stats', async (req, res) => {
  // De database telt zelf: één groep voor elke combinatie van droom en afloop.
  const groepen = await Lichtje.aggregate([
    { $group: { _id: { droom: '$droom', afloop: '$afloop' }, aantal: { $sum: 1 } } },
  ])

  // Alles begint op 0, zodat een droom zonder lichtjes er ook bij staat.
  const stats = { ...maakTelling(), dromen: {} }
  for (const droom of DROMEN) stats.dromen[droom] = maakTelling()

  for (const { _id, aantal } of groepen) {
    const telling = stats.dromen[_id.droom]
    // Een onbekende droom of afloop tellen we niet mee.
    if (!telling || !AFLOPEN.includes(_id.afloop)) continue

    telling[_id.afloop] += aantal
    telling.totaal += aantal
    stats[_id.afloop] += aantal
    stats.totaal += aantal
  }

  res.json(stats)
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
  // Pas na het opslaan: zo horen bezoekers alleen over lichtjes die echt bestaan.
  stuurNieuwLichtje(lichtje)
})

export default router
