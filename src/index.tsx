import { Hono } from 'hono'
import { serveStatic } from 'hono/cloudflare-workers'
import { landingPage } from './routes/landing'
import { dashboardPage } from './routes/dashboard'
import { newTripPage } from './routes/newtrip'
import { upgradePageRoute } from './routes/upgrade'
import { loginPage, registerPage } from './routes/auth'
import { tripsPage } from './routes/trips'
import { financePage } from './routes/finance'
import { eventsPage } from './routes/events'
import { profilePage } from './routes/profile'
import { settingsPage, planPage } from './routes/settings'
import { apiRoutes } from './routes/api'

const app = new Hono()

// Static files
app.use('/static/*', serveStatic({ root: './' }))
app.use('/public/*', serveStatic({ root: './' }))

// Favicon
app.get('/favicon.ico', (c) => c.redirect('/public/favicon.svg'))
app.get('/favicon.svg', (c) => {
  return new Response(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:#0ea0e9"/><stop offset="100%" style="stop-color:#14b8a6"/></linearGradient></defs><rect width="100" height="100" rx="20" fill="url(#g)"/><text x="50" y="70" font-size="60" text-anchor="middle">✈</text></svg>`, {
    headers: { 'Content-Type': 'image/svg+xml' }
  })
})

// API routes
app.route('/api', apiRoutes)

// Pages
app.get('/', landingPage)
app.get('/login', loginPage)
app.get('/register', registerPage)
app.get('/dashboard', dashboardPage)
app.get('/dashboard/viagens', tripsPage)
app.get('/dashboard/nova-viagem', newTripPage)
app.get('/dashboard/gastos', financePage)
app.get('/dashboard/eventos', eventsPage)
app.get('/dashboard/perfil', profilePage)
app.get('/dashboard/configuracoes', settingsPage)
app.get('/dashboard/plano', planPage)
app.get('/upgrade', upgradePageRoute)

export default app
