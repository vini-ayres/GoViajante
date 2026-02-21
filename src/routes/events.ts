import { Context } from 'hono'
import { dashboardLayout } from '../lib/layout'

export const eventsPage = (c: Context) => {
  const content = `
  <script>(function(){const u=localStorage.getItem('goviajante_user');if(!u){window.location.href='/login';return;}const user=JSON.parse(u);if(user.plan!=='premium'){window.location.href='/upgrade';}})()</script>
  
  <div class="flex items-center justify-between mb-6">
    <div>
      <h2 class="text-2xl font-bold text-gray-900">Eventos & Promoções</h2>
      <p class="text-gray-500 text-sm mt-1">Alertas personalizados para seus destinos</p>
    </div>
    <div class="flex items-center gap-2 px-3 py-2 bg-emerald-50 rounded-xl border border-emerald-200">
      <div class="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
      <span class="text-xs font-semibold text-emerald-700">Alertas ativos</span>
    </div>
  </div>

  <!-- Price Alerts -->
  <div class="bg-gradient-to-r from-red-50 to-orange-50 rounded-2xl p-5 border border-red-100 mb-6">
    <div class="flex items-center gap-3 mb-4">
      <div class="w-10 h-10 rounded-xl bg-red-100 flex items-center justify-center">
        <i class="fas fa-tags text-red-500 animate-pulse"></i>
      </div>
      <div>
        <h3 class="font-bold text-gray-800">🔥 Alertas de Preço Ativo</h3>
        <p class="text-xs text-gray-500">Atualizados há 2 minutos</p>
      </div>
    </div>
    <div class="grid sm:grid-cols-2 gap-3" id="priceAlerts">
      <!-- Populated by JS -->
    </div>
  </div>

  <div class="grid lg:grid-cols-2 gap-6 mb-6">
    <!-- Events -->
    <div class="bg-white rounded-2xl border border-gray-100 p-6">
      <div class="flex items-center justify-between mb-5">
        <h3 class="font-bold text-gray-800">Eventos Locais</h3>
        <div class="flex gap-2">
          ${['Shows', 'Festivais', 'Gastronomia', 'Arte'].map((t, i) => `
          <button onclick="filterEvents('${t}')" class="event-filter text-xs px-2.5 py-1 rounded-lg font-medium transition-all ${i === 0 ? 'bg-ocean-500 text-white' : 'bg-gray-100 text-gray-600 hover:bg-ocean-50 hover:text-ocean-600'}">${t}</button>`).join('')}
        </div>
      </div>
      <div id="eventsList" class="space-y-4">
        <!-- Populated by JS -->
      </div>
    </div>
    
    <!-- Local Promotions -->
    <div class="bg-white rounded-2xl border border-gray-100 p-6">
      <h3 class="font-bold text-gray-800 mb-5">Promoções Locais</h3>
      <div id="promosList" class="space-y-4">
        <!-- Populated by JS -->
      </div>
    </div>
  </div>

  <!-- Notification Settings -->
  <div class="bg-white rounded-2xl border border-gray-100 p-6">
    <h3 class="font-bold text-gray-800 mb-5">Configurar Notificações</h3>
    <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
      ${[
        { icon: 'fa-plane', label: 'Queda de preço de voos', active: true },
        { icon: 'fa-hotel', label: 'Promoções de hotéis', active: true },
        { icon: 'fa-music', label: 'Shows e festivais', active: true },
        { icon: 'fa-utensils', label: 'Eventos gastronômicos', active: false },
        { icon: 'fa-sun', label: 'Alertas de clima', active: true },
        { icon: 'fa-percent', label: 'Cupons e descontos', active: false },
      ].map(n => `
      <div class="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100">
        <div class="flex items-center gap-3">
          <div class="w-8 h-8 rounded-lg bg-white flex items-center justify-center shadow-sm">
            <i class="fas ${n.icon} text-sm text-ocean-500"></i>
          </div>
          <span class="text-sm font-medium text-gray-700">${n.label}</span>
        </div>
        <label class="relative inline-flex items-center cursor-pointer">
          <input type="checkbox" class="sr-only peer" ${n.active ? 'checked' : ''}>
          <div class="w-10 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-4 after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-ocean-500"></div>
        </label>
      </div>`).join('')}
    </div>
  </div>

  <script>
    // Price Alerts
    const alerts = [
      { dest: 'Maceió', from: 'SP', oldPrice: 650, newPrice: 420, change: -35, type: 'Passagem aérea' },
      { dest: 'Lisboa', from: 'SP', oldPrice: 3200, newPrice: 2450, change: -23, type: 'Passagem aérea' },
      { dest: 'Buenos Aires', from: 'RJ', oldPrice: 980, newPrice: 720, change: -27, type: 'Hotel 4★' },
      { dest: 'Florianópolis', from: 'BH', oldPrice: 380, newPrice: 290, change: -24, type: 'Hotel 3★' },
    ];
    
    document.getElementById('priceAlerts').innerHTML = alerts.map(a => \`
    <div class="flex items-center justify-between bg-white rounded-xl p-3 border border-red-100 shadow-sm">
      <div class="flex items-center gap-3">
        <div class="w-9 h-9 rounded-lg bg-red-50 flex items-center justify-center">
          <i class="fas fa-arrow-down text-red-500 text-xs"></i>
        </div>
        <div>
          <p class="text-sm font-bold text-gray-800">\${a.dest}</p>
          <p class="text-xs text-gray-500">\${a.type} • De \${a.from}</p>
        </div>
      </div>
      <div class="text-right">
        <p class="text-base font-black text-red-500">R$\${a.newPrice.toLocaleString('pt-BR')}</p>
        <p class="text-xs text-gray-400 line-through">R$\${a.oldPrice.toLocaleString('pt-BR')}</p>
        <p class="text-xs font-bold text-emerald-500">\${a.change}%</p>
      </div>
    </div>
    \`).join('');
    
    // Events
    const events = [
      { name: 'Festival de Jazz na Praia', dest: 'Maceió', date: '20 Jul', type: 'Shows', icon: '🎵', price: 'A partir de R$80' },
      { name: 'Feira Gastronômica do Nordeste', dest: 'Recife', date: '22-24 Jul', type: 'Gastronomia', icon: '🍽️', price: 'Entrada gratuita' },
      { name: 'Festival de Dança Contemporânea', dest: 'São Paulo', date: '25 Jul', type: 'Arte', icon: '💃', price: 'A partir de R$45' },
      { name: 'Carnaval Fora de Época', dest: 'Salvador', date: '27-28 Jul', type: 'Festivais', icon: '🎭', price: 'A partir de R$120' },
    ];
    
    function filterEvents(filter) {
      document.querySelectorAll('.event-filter').forEach(btn => {
        btn.className = btn.textContent === filter 
          ? 'event-filter text-xs px-2.5 py-1 rounded-lg font-medium transition-all bg-ocean-500 text-white'
          : 'event-filter text-xs px-2.5 py-1 rounded-lg font-medium transition-all bg-gray-100 text-gray-600 hover:bg-ocean-50 hover:text-ocean-600';
      });
      const filtered = filter === 'Todos' ? events : events.filter(e => e.type === filter);
      renderEvents(filtered);
    }
    
    function renderEvents(evts) {
      document.getElementById('eventsList').innerHTML = evts.map(e => \`
      <div class="flex items-start gap-3 p-4 rounded-xl bg-gray-50 border border-gray-100 hover:border-ocean-200 transition-all cursor-pointer hover:shadow-sm">
        <div class="text-2xl">\${e.icon}</div>
        <div class="flex-1">
          <p class="font-semibold text-gray-800 text-sm">\${e.name}</p>
          <div class="flex items-center gap-3 mt-1 text-xs text-gray-500">
            <span><i class="fas fa-map-marker-alt text-ocean-400 mr-1"></i>\${e.dest}</span>
            <span><i class="fas fa-calendar text-ocean-400 mr-1"></i>\${e.date}</span>
          </div>
          <p class="text-xs text-emerald-600 font-semibold mt-1.5">\${e.price}</p>
        </div>
        <button class="text-ocean-500 hover:text-ocean-600 text-xs font-bold whitespace-nowrap">+ Adicionar</button>
      </div>
      \`).join('');
    }
    renderEvents(events);
    
    // Promos
    const promos = [
      { store: 'Accor Hotels', offer: '30% OFF em hospedagens', dest: 'Brasil todo', expires: '31 Jul', icon: '🏨', code: 'GOVIA30' },
      { store: 'Decolar', offer: '20% OFF em pacotes completos', dest: 'Sul América', expires: '15 Ago', icon: '✈️', code: 'GOVIAPKG' },
      { store: 'GetYourGuide', offer: 'Passeio grátis na compra de 2', dest: 'Europa', expires: '28 Jul', icon: '🎯', code: 'FREEGOVIAJ' },
    ];
    
    document.getElementById('promosList').innerHTML = promos.map(p => \`
    <div class="border border-dashed border-ocean-200 rounded-xl p-4 bg-ocean-50/50 hover:bg-ocean-50 transition-all cursor-pointer">
      <div class="flex items-center justify-between mb-2">
        <div class="flex items-center gap-2">
          <span class="text-xl">\${p.icon}</span>
          <span class="font-bold text-gray-800 text-sm">\${p.store}</span>
        </div>
        <span class="text-xs text-gray-400">Expira \${p.expires}</span>
      </div>
      <p class="text-sm text-gray-700 font-semibold mb-1">\${p.offer}</p>
      <p class="text-xs text-gray-500 mb-2"><i class="fas fa-map-marker-alt text-ocean-400 mr-1"></i>\${p.dest}</p>
      <div class="flex items-center justify-between">
        <code class="bg-white text-ocean-600 text-xs font-bold px-2 py-1 rounded-lg border border-ocean-200">\${p.code}</code>
        <button onclick="navigator.clipboard.writeText('\${p.code}').then(()=>alert('Código copiado!'))" class="text-xs text-ocean-500 font-bold hover:text-ocean-600">
          <i class="fas fa-copy mr-1"></i>Copiar
        </button>
      </div>
    </div>
    \`).join('');
  </script>
  `;
  return c.html(dashboardLayout('Eventos & Promoções', content, 'eventos', 'premium'));
};
