import { Context } from 'hono'
import { dashboardLayout } from '../lib/layout'

export const dashboardPage = (c: Context) => {
  const content = `
  <!-- Auth guard -->
  <script>
    (function() {
      const u = localStorage.getItem('goviajante_user');
      if (!u) window.location.href = '/login';
    })();
  </script>
  
  <!-- Welcome Header -->
  <div class="mb-8">
    <h2 class="text-2xl font-bold text-gray-900 mb-1">Olá, <span id="welcomeName" class="gradient-text">Viajante</span>! 👋</h2>
    <p class="text-gray-500">Pronto para planejar sua próxima aventura?</p>
  </div>

  <!-- Stats Grid -->
  <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
    <div class="bg-white rounded-2xl p-5 border border-gray-100 card-hover">
      <div class="flex items-center justify-between mb-3">
        <div class="w-10 h-10 rounded-xl bg-ocean-50 flex items-center justify-center">
          <i class="fas fa-suitcase-rolling text-ocean-500"></i>
        </div>
        <span class="text-xs font-semibold text-emerald-500 bg-emerald-50 px-2 py-1 rounded-full">+2 este mês</span>
      </div>
      <div class="text-2xl font-bold text-gray-800 mb-1" id="statTrips">0</div>
      <p class="text-sm text-gray-500">Viagens planejadas</p>
    </div>
    
    <div class="bg-white rounded-2xl p-5 border border-gray-100 card-hover">
      <div class="flex items-center justify-between mb-3">
        <div class="w-10 h-10 rounded-xl bg-turq-50 flex items-center justify-center">
          <i class="fas fa-map-marker-alt text-turq-500"></i>
        </div>
        <span class="text-xs font-semibold text-ocean-500 bg-ocean-50 px-2 py-1 rounded-full">Nacional</span>
      </div>
      <div class="text-2xl font-bold text-gray-800 mb-1" id="statDestinations">0</div>
      <p class="text-sm text-gray-500">Destinos visitados</p>
    </div>
    
    <div class="bg-white rounded-2xl p-5 border border-gray-100 card-hover">
      <div class="flex items-center justify-between mb-3">
        <div class="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center">
          <i class="fas fa-wallet text-amber-500"></i>
        </div>
        <span class="text-xs font-semibold text-gray-500 bg-gray-100 px-2 py-1 rounded-full" id="planBadge">Free</span>
      </div>
      <div class="text-2xl font-bold text-gray-800 mb-1" id="statBudget">R$0</div>
      <p class="text-sm text-gray-500">Investido em viagens</p>
    </div>
    
    <div class="bg-white rounded-2xl p-5 border border-gray-100 card-hover">
      <div class="flex items-center justify-between mb-3">
        <div class="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center">
          <i class="fas fa-star text-purple-500"></i>
        </div>
        <span class="text-xs font-semibold text-purple-500 bg-purple-50 px-2 py-1 rounded-full">Top 10%</span>
      </div>
      <div class="text-2xl font-bold text-gray-800 mb-1" id="statScore">98</div>
      <p class="text-sm text-gray-500">Score de viajante</p>
    </div>
  </div>

  <div class="grid lg:grid-cols-3 gap-6 mb-8">
    <!-- Recent Trips -->
    <div class="lg:col-span-2 bg-white rounded-2xl border border-gray-100 overflow-hidden">
      <div class="p-6 border-b border-gray-50 flex items-center justify-between">
        <h3 class="font-bold text-gray-800">Viagens Recentes</h3>
        <a href="/dashboard/viagens" class="text-sm text-ocean-500 hover:text-ocean-600 font-medium flex items-center gap-1">
          Ver todas <i class="fas fa-arrow-right text-xs"></i>
        </a>
      </div>
      <div id="recentTrips" class="p-6">
        <!-- Populated by JS -->
        <div class="text-center py-8">
          <div class="text-5xl mb-3">🗺️</div>
          <p class="text-gray-500 mb-4">Nenhuma viagem planejada ainda</p>
          <a href="/dashboard/nova-viagem" class="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-ocean-500 to-turq-500 text-white text-sm font-bold rounded-xl hover:opacity-90 transition-opacity shadow-md">
            <i class="fas fa-plus"></i> Criar primeira viagem
          </a>
        </div>
      </div>
    </div>

    <!-- Right Column -->
    <div class="space-y-5">
      <!-- Plan Card -->
      <div id="planCard" class="bg-gradient-to-br from-ocean-500 to-turq-500 rounded-2xl p-6 text-white">
        <!-- Populated by JS -->
      </div>

      <!-- AI Tip -->
      <div class="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-5 border border-purple-100">
        <div class="flex items-center gap-2 mb-3">
          <div class="w-8 h-8 bg-gradient-to-br from-purple-400 to-pink-400 rounded-lg flex items-center justify-center">
            <i class="fas fa-lightbulb text-white text-sm"></i>
          </div>
          <span class="font-semibold text-purple-800 text-sm">Dica da IA</span>
        </div>
        <p class="text-purple-700 text-sm leading-relaxed">Setembro e outubro são os meses com melhores preços para Europa. Que tal planejar já? 🇪🇺</p>
        <a href="/dashboard/nova-viagem" class="mt-3 inline-block text-xs font-bold text-purple-600 hover:text-purple-700">
          Planejar agora →
        </a>
      </div>
    </div>
  </div>

  <!-- Destinations Recommendation -->
  <div class="bg-white rounded-2xl border border-gray-100 p-6">
    <div class="flex items-center justify-between mb-6">
      <h3 class="font-bold text-gray-800">Destinos em Alta para Você</h3>
      <span class="text-xs text-ocean-500 bg-ocean-50 px-3 py-1 rounded-full font-medium">✨ Recomendado pela IA</span>
    </div>
    <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
      ${[
        { img: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=400&q=70', name: 'Florença', country: 'Itália', price: 'R$12.500', tag: 'Cultural' },
        { img: 'https://images.unsplash.com/photo-1553913861-c0fddf2619ee?w=400&q=70', name: 'Maldivas', country: 'Oceano Índico', price: 'R$18.000', tag: 'Praia' },
        { img: 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?w=400&q=70', name: 'Bali', country: 'Indonésia', price: 'R$9.500', tag: 'Aventura' },
        { img: 'https://images.unsplash.com/photo-1483729558449-99ef09a8c325?w=400&q=70', name: 'Buenos Aires', country: 'Argentina', price: 'R$4.200', tag: 'Gastronomia' },
      ].map(d => `
      <a href="/dashboard/nova-viagem?dest=${encodeURIComponent(d.name)}" class="card-hover group overflow-hidden rounded-xl border border-gray-100">
        <div class="relative h-28 overflow-hidden">
          <img src="${d.img}" alt="${d.name}" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110">
          <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
          <div class="absolute bottom-2 left-2">
            <p class="text-white font-bold text-sm">${d.name}</p>
            <p class="text-white/70 text-xs">${d.country}</p>
          </div>
          <div class="absolute top-2 right-2 bg-white/90 rounded-lg px-1.5 py-0.5 text-xs font-bold text-ocean-600">${d.tag}</div>
        </div>
        <div class="p-3">
          <p class="text-xs text-gray-500">A partir de</p>
          <p class="text-sm font-bold text-ocean-600">${d.price}</p>
        </div>
      </a>
      `).join('')}
    </div>
  </div>

  <script>
    // Load user data
    const userData = JSON.parse(localStorage.getItem('goviajante_user') || '{}');
    const trips = JSON.parse(localStorage.getItem('goviajante_trips') || '[]');
    
    // Set welcome name
    document.getElementById('welcomeName').textContent = userData.name ? userData.name.split(' ')[0] : 'Viajante';
    
    // Set stats
    document.getElementById('statTrips').textContent = trips.length;
    document.getElementById('statDestinations').textContent = new Set(trips.map(t => t.destination)).size;
    document.getElementById('statBudget').textContent = 'R$' + trips.reduce((a, t) => a + (t.budget || 0), 0).toLocaleString('pt-BR');
    
    const planBadge = document.getElementById('planBadge');
    if (userData.plan === 'premium') {
      planBadge.textContent = 'Premium';
      planBadge.className = 'text-xs font-semibold text-amber-600 bg-amber-50 px-2 py-1 rounded-full';
    }
    
    // Plan card
    const planCard = document.getElementById('planCard');
    if (userData.plan === 'premium') {
      planCard.innerHTML = \`
        <div class="flex items-center gap-2 mb-3">
          <i class="fas fa-crown text-yellow-300"></i>
          <span class="font-bold text-sm">Plano Premium</span>
        </div>
        <p class="text-white/80 text-xs mb-4">Você tem acesso a todos os recursos avançados!</p>
        <div class="space-y-2">
          <div class="flex items-center gap-2 text-xs text-white/90"><i class="fas fa-check w-4"></i>Planejamentos ilimitados</div>
          <div class="flex items-center gap-2 text-xs text-white/90"><i class="fas fa-check w-4"></i>IA Concierge 24/7</div>
          <div class="flex items-center gap-2 text-xs text-white/90"><i class="fas fa-check w-4"></i>Exportação em PDF</div>
        </div>
      \`;
    } else {
      const used = userData.tripsThisMonth || 0;
      planCard.innerHTML = \`
        <div class="flex items-center justify-between mb-3">
          <span class="font-bold text-sm">Plano Gratuito</span>
          <span class="bg-white/20 text-xs px-2 py-0.5 rounded-full">\${used}/2 usados</span>
        </div>
        <div class="w-full bg-white/20 rounded-full h-2 mb-3">
          <div class="bg-white rounded-full h-2 transition-all" style="width:\${(used/2)*100}%"></div>
        </div>
        <p class="text-white/80 text-xs mb-4">Faça upgrade para viagens ilimitadas!</p>
        <a href="/upgrade" class="block w-full py-2.5 bg-white text-ocean-600 text-xs font-bold rounded-xl text-center hover:bg-ocean-50 transition-colors shadow-sm">
          <i class="fas fa-crown mr-1 text-amber-400"></i> Assinar Premium
        </a>
      \`;
    }
    
    // Recent trips
    if (trips.length > 0) {
      const recentTrips = document.getElementById('recentTrips');
      recentTrips.innerHTML = trips.slice(0, 3).map(trip => {
        const statusColors = {
          planning: 'bg-blue-50 text-blue-600',
          confirmed: 'bg-emerald-50 text-emerald-600',
          ongoing: 'bg-amber-50 text-amber-600',
          completed: 'bg-gray-100 text-gray-500'
        };
        const statusLabels = { planning: 'Planejando', confirmed: 'Confirmada', ongoing: 'Em andamento', completed: 'Concluída' };
        return \`
        <div class="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-50 transition-colors cursor-pointer" onclick="window.location.href='/dashboard/viagens'">
          <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-ocean-100 to-turq-100 flex items-center justify-center text-2xl flex-shrink-0">
            \${trip.type === 'praia' ? '🏖️' : trip.type === 'aventura' ? '🏔️' : trip.type === 'cultural' ? '🏛️' : '✈️'}
          </div>
          <div class="flex-1 min-w-0">
            <p class="font-semibold text-gray-800 text-sm truncate">\${trip.title || trip.destination}</p>
            <p class="text-xs text-gray-400">\${trip.destination} • \${trip.startDate || 'Data a definir'}</p>
          </div>
          <div class="flex flex-col items-end gap-1">
            <span class="text-xs font-bold text-ocean-600">R$\${(trip.budget || 0).toLocaleString('pt-BR')}</span>
            <span class="text-xs px-2 py-0.5 rounded-full font-medium \${statusColors[trip.status] || 'bg-gray-100 text-gray-500'}">\${statusLabels[trip.status] || trip.status}</span>
          </div>
        </div>
        \`;
      }).join('');
    }
  </script>
  `;

  return c.html(dashboardLayout('Dashboard', content, 'dashboard'));
};
