import { Hono } from 'hono'
import { cors } from 'hono/cors'

export const apiRoutes = new Hono()

apiRoutes.use('/*', cors())

// Health check
apiRoutes.get('/health', (c) => c.json({ status: 'ok', service: 'GoViajante API', version: '1.0.0' }))

// AI Trip Planning endpoint (simulated - in production, integrate with OpenAI/Claude)
apiRoutes.post('/ai/plan', async (c) => {
  const body = await c.req.json().catch(() => ({}))
  const { budget, origin, destination, duration, type, climate, interests } = body
  
  // In production: call OpenAI / Claude API here
  const response = {
    success: true,
    destinations: [
      {
        name: destination || 'Maceió, AL',
        description: 'Destino paradisíaco com praias de mar cristalino e piscinas naturais únicas no mundo',
        estimatedCost: Math.round((budget || 5000) * 0.85),
        highlights: ['Piscinas naturais de Pajuçara', 'Praia do Francês', 'Gastronomia nordestina', 'Mergulho'],
        climate: 'Tropical • 28°C média',
        rating: 4.8
      }
    ],
    itinerary: Array.from({ length: Math.min(duration || 5, 7) }, (_, i) => ({
      day: i + 1,
      theme: i === 0 ? 'Chegada e descanso' : i === (duration - 1) ? 'Despedida e retorno' : `Explorando ${destination || 'o destino'}`,
      morning: i === 0 ? 'Check-in e passeio de reconhecimento' : 'Passeio matinal com guia local',
      afternoon: 'Visita aos pontos turísticos principais',
      evening: 'Jantar em restaurante típico local',
      estimatedCost: Math.round((budget || 5000) / (duration || 5)),
    })),
    budget: {
      total: budget || 5000,
      estimated: Math.round((budget || 5000) * 0.85),
      breakdown: {
        accommodation: Math.round((budget || 5000) * 0.35),
        transport: Math.round((budget || 5000) * 0.25),
        food: Math.round((budget || 5000) * 0.20),
        activities: Math.round((budget || 5000) * 0.15),
        misc: Math.round((budget || 5000) * 0.05),
      }
    },
    generatedAt: new Date().toISOString()
  }
  
  return c.json(response)
})

// Destinations search
apiRoutes.get('/destinations', (c) => {
  const query = c.req.query('q') || ''
  const type = c.req.query('type') || 'all'
  
  const destinations = [
    { id: 1, name: 'Maceió', state: 'AL', country: 'Brasil', type: 'praia', emoji: '🏖️', avgCost: 3500, rating: 4.9 },
    { id: 2, name: 'Florianópolis', state: 'SC', country: 'Brasil', type: 'praia', emoji: '🌊', avgCost: 4200, rating: 4.7 },
    { id: 3, name: 'Chapada Diamantina', state: 'BA', country: 'Brasil', type: 'aventura', emoji: '🏔️', avgCost: 2800, rating: 4.8 },
    { id: 4, name: 'Fernando de Noronha', state: 'PE', country: 'Brasil', type: 'praia', emoji: '🐠', avgCost: 8500, rating: 5.0 },
    { id: 5, name: 'Lençóis Maranhenses', state: 'MA', country: 'Brasil', type: 'aventura', emoji: '🏜️', avgCost: 3200, rating: 4.9 },
    { id: 6, name: 'Lisboa', state: '', country: 'Portugal', type: 'cultural', emoji: '🇵🇹', avgCost: 9800, rating: 4.8 },
    { id: 7, name: 'Buenos Aires', state: '', country: 'Argentina', type: 'cultural', emoji: '🇦🇷', avgCost: 4500, rating: 4.7 },
    { id: 8, name: 'Cancún', state: '', country: 'México', type: 'praia', emoji: '🇲🇽', avgCost: 7200, rating: 4.6 },
  ]
  
  const filtered = destinations.filter(d => 
    (query === '' || d.name.toLowerCase().includes(query.toLowerCase())) &&
    (type === 'all' || d.type === type)
  )
  
  return c.json({ destinations: filtered, total: filtered.length })
})

// User trip plans
apiRoutes.post('/trips', async (c) => {
  const body = await c.req.json().catch(() => ({}))
  
  const trip = {
    id: 'trip_' + Date.now(),
    ...body,
    status: 'planning',
    createdAt: new Date().toISOString(),
  }
  
  return c.json({ success: true, trip })
})

// Price check simulation
apiRoutes.get('/prices/flights', (c) => {
  const origin = c.req.query('from') || 'GRU'
  const destination = c.req.query('to') || 'MCZ'
  const date = c.req.query('date') || new Date().toISOString().split('T')[0]
  
  const basePrice = Math.floor(Math.random() * 800) + 350
  
  return c.json({
    origin,
    destination,
    date,
    prices: [
      { airline: 'LATAM', price: basePrice, duration: '2h30', direct: true },
      { airline: 'Azul', price: basePrice - 80, duration: '3h15', direct: false },
      { airline: 'Gol', price: basePrice + 50, duration: '2h45', direct: true },
    ],
    currency: 'BRL',
    updatedAt: new Date().toISOString()
  })
})

// Events nearby
apiRoutes.get('/events', (c) => {
  const destination = c.req.query('dest') || ''
  
  return c.json({
    events: [
      { id: 1, name: 'Festival de Jazz', type: 'music', date: '2026-07-20', price: 80, destination },
      { id: 2, name: 'Feira Gastronômica', type: 'food', date: '2026-07-22', price: 0, destination },
      { id: 3, name: 'Tour Histórico', type: 'culture', date: '2026-07-21', price: 45, destination },
    ]
  })
})
