import Primus from 'primus'

// Eén Primus-object beheert alle open verbindingen met de bezoekers.
let primus

// Zet de websockets op, op dezelfde server en poort als Express.
export function startLive(server, toegelatenAdres) {
  primus = new Primus(server, { transformer: 'websockets' })

  // CORS geldt niet voor websockets. Daarom kijken we zelf van welke website
  // een verbinding komt: alleen onze eigen frontend mag binnen.
  primus.authorize((req, klaar) => {
    if (req.headers.origin === toegelatenAdres) return klaar()
    klaar({ statusCode: 403, message: 'Deze website mag niet verbinden.' })
  })
}

// Stuurt een nieuw lichtje naar iedereen die de site nu open heeft.
export function stuurNieuwLichtje(lichtje) {
  primus.write({ event: 'lichtje:nieuw', lichtje })
}
