import { Context } from 'hono'
import { dashboardLayout } from '../lib/layout'

export const tripsPage = (c: Context) => {
  const content = `
  <script>(function(){const u=localStorage.getItem('goviajante_user');if(!u)window.location.href='/login';})()</script>
  
  <div class="flex items-center justify-between mb-6">
    <div>
      <h2 class="text-2xl font-bold text-gray-900">Minhas Viagens</h2>
      <p class="text-gray-500 text-sm mt-1">Gerencie todos seus roteiros</p>
    </div>
    <a href="/dashboard/nova-viagem" class="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-ocean-500 to-turq-500 text-white text-sm font-bold rounded-xl hover:opacity-90 transition-opacity shadow-md">
      <i class="fas fa-plus"></i> Nova Viagem
    </a>
  </div>

  <!-- Filters -->
  <div class="flex gap-3 mb-6 overflow-x-auto pb-2">
    ${['Todas', 'Planejando', 'Confirmadas', 'Em andamento', 'Concluídas'].map((f, i) => `
    <button onclick="filterTrips('${f}')" class="filter-btn flex-shrink-0 px-4 py-2 rounded-xl text-sm font-medium transition-all ${i === 0 ? 'bg-ocean-500 text-white' : 'bg-white text-gray-600 border border-gray-200 hover:border-ocean-300'}">
      ${f}
    </button>`).join('')}
  </div>

  <!-- Trips Grid -->
  <div id="tripsContainer">
    <!-- Empty state -->
    <div id="emptyState" class="text-center py-16 hidden">
      <div class="text-6xl mb-4">🗺️</div>
      <h3 class="text-xl font-bold text-gray-700 mb-2">Nenhuma viagem encontrada</h3>
      <p class="text-gray-500 mb-6">Comece planejando sua primeira aventura!</p>
      <a href="/dashboard/nova-viagem" class="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-ocean-500 to-turq-500 text-white font-bold rounded-xl hover:opacity-90 transition-opacity shadow-md">
        <i class="fas fa-magic"></i> Criar com IA
      </a>
    </div>
    
    <div id="tripsGrid" class="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
      <!-- Populated by JS -->
    </div>
    
    <!-- Skeleton (shown while loading) -->
    <div id="skeleton" class="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
      ${[1,2,3].map(() => `
      <div class="bg-white rounded-2xl border border-gray-100 overflow-hidden animate-pulse">
        <div class="h-40 bg-gray-200"></div>
        <div class="p-5 space-y-3">
          <div class="h-4 bg-gray-200 rounded w-3/4"></div>
          <div class="h-3 bg-gray-200 rounded w-1/2"></div>
          <div class="h-8 bg-gray-200 rounded"></div>
        </div>
      </div>`).join('')}
    </div>
  </div>

  <script>
    const tripImages = {
      praia: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&q=70',
      aventura: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600&q=70',
      cultural: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=600&q=70',
      gastronomia: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=70',
      romantica: 'https://images.unsplash.com/photo-1531572753322-ad063cecc140?w=600&q=70',
      familia: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=600&q=70',
      default: 'https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=600&q=70',
    };
    
    const statusConfig = {
      planning: { label: 'Planejando', bg: 'bg-blue-50', text: 'text-blue-600', dot: 'bg-blue-400' },
      confirmed: { label: 'Confirmada', bg: 'bg-emerald-50', text: 'text-emerald-600', dot: 'bg-emerald-400' },
      ongoing: { label: 'Em andamento', bg: 'bg-amber-50', text: 'text-amber-600', dot: 'bg-amber-400 animate-pulse' },
      completed: { label: 'Concluída', bg: 'bg-gray-100', text: 'text-gray-500', dot: 'bg-gray-400' },
    };
    
    let allTrips = [];
    
    function loadTrips() {
      setTimeout(() => {
        document.getElementById('skeleton').classList.add('hidden');
        allTrips = JSON.parse(localStorage.getItem('goviajante_trips') || '[]');
        
        // Add demo trips if empty
        if (allTrips.length === 0) {
          allTrips = [
            { id: 'demo1', title: 'Maceió — Praia dos sonhos', destination: 'Maceió, AL', origin: 'São Paulo, SP', startDate: '2026-07-15', budget: 4500, spent: 0, status: 'planning', type: 'praia', createdAt: new Date().toISOString() },
            { id: 'demo2', title: 'Buenos Aires Cultural', destination: 'Buenos Aires', origin: 'Rio de Janeiro, RJ', startDate: '2026-08-10', budget: 6200, spent: 3100, status: 'confirmed', type: 'cultural', createdAt: new Date().toISOString() },
            { id: 'demo3', title: 'Chapada dos Veadeiros', destination: 'Chapada dos Veadeiros, GO', origin: 'Brasília, DF', startDate: '2025-10-05', budget: 2800, spent: 2800, status: 'completed', type: 'aventura', createdAt: new Date().toISOString() },
          ];
          localStorage.setItem('goviajante_trips', JSON.stringify(allTrips));
        }
        
        renderTrips(allTrips);
      }, 800);
    }
    
    function renderTrips(trips) {
      const grid = document.getElementById('tripsGrid');
      const empty = document.getElementById('emptyState');
      
      if (trips.length === 0) {
        grid.innerHTML = '';
        empty.classList.remove('hidden');
        return;
      }
      empty.classList.add('hidden');
      
      grid.innerHTML = trips.map(trip => {
        const s = statusConfig[trip.status] || statusConfig.planning;
        const img = tripImages[trip.type] || tripImages.default;
        const spentPct = trip.budget ? Math.min(100, Math.round((trip.spent / trip.budget) * 100)) : 0;
        const dateFormatted = trip.startDate ? new Date(trip.startDate + 'T12:00:00').toLocaleDateString('pt-BR', { day: 'numeric', month: 'short', year: 'numeric' }) : 'Data a definir';
        
        return \`
        <div class="bg-white rounded-2xl border border-gray-100 overflow-hidden card-hover group">
          <div class="relative h-44 overflow-hidden">
            <img src="\${img}" alt="\${trip.destination}" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy">
            <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            <div class="absolute top-3 right-3">
              <span class="inline-flex items-center gap-1.5 px-3 py-1 \${s.bg} \${s.text} text-xs font-bold rounded-full backdrop-blur-sm">
                <span class="w-1.5 h-1.5 rounded-full \${s.dot}"></span>\${s.label}
              </span>
            </div>
            <div class="absolute bottom-3 left-3 right-3">
              <h3 class="text-white font-bold text-base truncate">\${trip.title || trip.destination}</h3>
              <div class="flex items-center gap-2 mt-1">
                <i class="fas fa-map-marker-alt text-white/70 text-xs"></i>
                <span class="text-white/80 text-xs truncate">\${trip.destination}</span>
              </div>
            </div>
          </div>
          
          <div class="p-5">
            <div class="flex items-center gap-3 text-xs text-gray-500 mb-4">
              <span class="flex items-center gap-1.5"><i class="fas fa-calendar text-ocean-400"></i>\${dateFormatted}</span>
              <span class="text-gray-200">|</span>
              <span class="flex items-center gap-1.5"><i class="fas fa-plane text-ocean-400"></i>\${trip.origin || 'Origem'}</span>
            </div>
            
            <div class="mb-4">
              <div class="flex items-center justify-between mb-1.5">
                <span class="text-xs font-semibold text-gray-600">Orçamento</span>
                <span class="text-xs text-gray-500">\${spentPct}% usado</span>
              </div>
              <div class="w-full bg-gray-100 rounded-full h-2">
                <div class="h-2 rounded-full transition-all \${spentPct > 90 ? 'bg-red-400' : spentPct > 60 ? 'bg-amber-400' : 'bg-gradient-to-r from-ocean-400 to-turq-400'}" style="width:\${spentPct}%"></div>
              </div>
              <div class="flex items-center justify-between mt-1.5">
                <span class="text-xs text-gray-500">Gasto: R$\${(trip.spent || 0).toLocaleString('pt-BR')}</span>
                <span class="text-xs font-bold text-gray-700">R$\${(trip.budget || 0).toLocaleString('pt-BR')}</span>
              </div>
            </div>
            
            <div class="flex gap-2">
              <a href="/dashboard/nova-viagem?view=\${trip.id}" class="flex-1 py-2 text-center bg-ocean-50 text-ocean-600 text-xs font-bold rounded-xl hover:bg-ocean-100 transition-colors">
                <i class="fas fa-eye mr-1"></i> Ver Roteiro
              </a>
              <button onclick="deleteTrip('\${trip.id}')" class="px-3 py-2 text-gray-400 hover:text-red-400 hover:bg-red-50 rounded-xl transition-colors" title="Excluir">
                <i class="fas fa-trash text-xs"></i>
              </button>
            </div>
          </div>
        </div>
        \`;
      }).join('');
    }
    
    function filterTrips(filter) {
      document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.className = btn.textContent.trim() === filter 
          ? 'filter-btn flex-shrink-0 px-4 py-2 rounded-xl text-sm font-medium transition-all bg-ocean-500 text-white'
          : 'filter-btn flex-shrink-0 px-4 py-2 rounded-xl text-sm font-medium transition-all bg-white text-gray-600 border border-gray-200 hover:border-ocean-300';
      });
      
      const filterMap = { 'Planejando': 'planning', 'Confirmadas': 'confirmed', 'Em andamento': 'ongoing', 'Concluídas': 'completed' };
      const filtered = filter === 'Todas' ? allTrips : allTrips.filter(t => t.status === filterMap[filter]);
      renderTrips(filtered);
    }
    
    function deleteTrip(id) {
      if (!confirm('Deseja excluir esta viagem?')) return;
      allTrips = allTrips.filter(t => t.id !== id);
      localStorage.setItem('goviajante_trips', JSON.stringify(allTrips));
      renderTrips(allTrips);
    }
    
    loadTrips();
  </script>
  `;
  return c.html(dashboardLayout('Minhas Viagens', content, 'viagens'));
};
