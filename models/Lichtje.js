import mongoose from 'mongoose'

// De vaste lijst met dromen. Er is geen vrije tekst, zodat er niets
// kwetsends op de zee kan verschijnen.
export const DROMEN = ['thuis', 'werk', 'studie', 'familie', 'vrijheid']

// De mogelijke afloop van een oversteek. De server kiest, nooit de browser.
export const AFLOPEN = ['arrives', 'sentBack', 'goesOut']

// Een Lichtje is één lichtje op de zee: een droom, een afloop en een tijd.
const lichtjeSchema = new mongoose.Schema({
  droom: { type: String, required: true, enum: DROMEN },
  afloop: { type: String, required: true, enum: AFLOPEN },
  tijd: { type: Date, default: Date.now },
})

export default mongoose.model('Lichtje', lichtjeSchema)
