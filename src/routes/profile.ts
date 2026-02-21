import { Context } from 'hono'
import { dashboardLayout } from '../lib/layout'

export const profilePage = (c: Context) => {
  const content = `
  <script>(function(){const u=localStorage.getItem('goviajante_user');if(!u)window.location.href='/login';})()</script>
  
  <div class="max-w-3xl mx-auto">
    <div class="mb-6">
      <h2 class="text-2xl font-bold text-gray-900">Meu Perfil</h2>
      <p class="text-gray-500 text-sm mt-1">Gerencie suas informações pessoais</p>
    </div>

    <!-- Profile Card -->
    <div class="bg-white rounded-3xl border border-gray-100 p-8 mb-6 shadow-sm">
      <div class="flex flex-col sm:flex-row items-center sm:items-start gap-6 mb-8">
        <div class="relative">
          <div id="profileAvatar" class="w-24 h-24 rounded-3xl bg-gradient-to-br from-ocean-400 to-turq-400 flex items-center justify-center text-white text-4xl font-bold shadow-lg">
            U
          </div>
          <button class="absolute -bottom-2 -right-2 w-8 h-8 bg-white border-2 border-gray-200 rounded-xl flex items-center justify-center hover:bg-ocean-50 transition-colors shadow-sm">
            <i class="fas fa-camera text-gray-500 text-xs"></i>
          </button>
        </div>
        <div class="text-center sm:text-left">
          <h3 id="profileName" class="text-2xl font-bold text-gray-900">Usuário</h3>
          <p id="profileEmail" class="text-gray-500 mt-1">email@exemplo.com</p>
          <div class="flex items-center gap-2 mt-2 justify-center sm:justify-start">
            <span id="profilePlanBadge" class="inline-flex items-center gap-1.5 px-3 py-1 bg-gray-100 text-gray-600 text-xs font-bold rounded-full">
              Plano Gratuito
            </span>
            <span class="text-xs text-gray-400" id="memberSince">Membro desde 2026</span>
          </div>
        </div>
      </div>

      <!-- Travel Preferences -->
      <div class="border-t border-gray-100 pt-6 mb-6">
        <h4 class="font-bold text-gray-800 mb-4">Preferências de Viagem</h4>
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
          ${[
            { id: 'pref_praia', emoji: '🏖️', label: 'Praia' },
            { id: 'pref_aventura', emoji: '🏔️', label: 'Aventura' },
            { id: 'pref_cultura', emoji: '🏛️', label: 'Cultura' },
            { id: 'pref_gastronomia', emoji: '🍽️', label: 'Gastronomia' },
          ].map(p => `
          <label class="flex items-center gap-2 p-3 border-2 border-gray-200 rounded-xl cursor-pointer hover:border-ocean-300 has-[:checked]:border-ocean-400 has-[:checked]:bg-ocean-50 transition-all">
            <input type="checkbox" class="sr-only" id="${p.id}">
            <span class="text-xl">${p.emoji}</span>
            <span class="text-sm font-medium text-gray-700">${p.label}</span>
          </label>`).join('')}
        </div>
      </div>

      <!-- Stats -->
      <div class="border-t border-gray-100 pt-6 mb-6">
        <h4 class="font-bold text-gray-800 mb-4">Estatísticas do Viajante</h4>
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div class="text-center p-4 bg-ocean-50 rounded-2xl">
            <div class="text-2xl font-bold text-ocean-600" id="statViagens">0</div>
            <p class="text-xs text-gray-500 mt-1">Viagens</p>
          </div>
          <div class="text-center p-4 bg-turq-50 rounded-2xl">
            <div class="text-2xl font-bold text-turq-600" id="statDestinos">0</div>
            <p class="text-xs text-gray-500 mt-1">Destinos</p>
          </div>
          <div class="text-center p-4 bg-amber-50 rounded-2xl">
            <div class="text-2xl font-bold text-amber-600">98</div>
            <p class="text-xs text-gray-500 mt-1">Score IA</p>
          </div>
          <div class="text-center p-4 bg-purple-50 rounded-2xl">
            <div class="text-2xl font-bold text-purple-600" id="statKm">0</div>
            <p class="text-xs text-gray-500 mt-1">Km viajados</p>
          </div>
        </div>
      </div>
      
      <!-- Travel Style -->
      <div class="border-t border-gray-100 pt-6">
        <h4 class="font-bold text-gray-800 mb-2">Seu Estilo de Viagem</h4>
        <div class="flex items-center gap-3">
          <div class="text-4xl">🌊</div>
          <div>
            <p class="font-bold text-gray-800">Explorador Tropical</p>
            <p class="text-sm text-gray-500">Você ama praias, aventura e gastronomia local. A IA personaliza seus roteiros baseado nisso!</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Edit Form -->
    <div class="bg-white rounded-3xl border border-gray-100 p-8 shadow-sm">
      <h4 class="font-bold text-gray-800 mb-6">Editar Informações</h4>
      <form onsubmit="saveProfile(event)" class="space-y-5">
        <div class="grid sm:grid-cols-2 gap-5">
          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-2">Nome completo</label>
            <input type="text" id="editName" class="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-sm focus:border-ocean-400 focus:ring-2 focus:ring-ocean-100 outline-none transition-all">
          </div>
          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-2">E-mail</label>
            <input type="email" id="editEmail" class="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-sm focus:border-ocean-400 focus:ring-2 focus:ring-ocean-100 outline-none transition-all bg-gray-50" readonly>
          </div>
        </div>
        <div class="grid sm:grid-cols-2 gap-5">
          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-2">Cidade natal</label>
            <input type="text" id="editCity" placeholder="São Paulo, SP" class="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-sm focus:border-ocean-400 focus:ring-2 focus:ring-ocean-100 outline-none transition-all">
          </div>
          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-2">Passaporte</label>
            <select id="editPassport" class="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-sm focus:border-ocean-400 focus:ring-2 focus:ring-ocean-100 outline-none transition-all">
              <option>Brasileiro 🇧🇷</option>
              <option>Dupla cidadania</option>
              <option>Outro</option>
            </select>
          </div>
        </div>
        <div>
          <label class="block text-sm font-semibold text-gray-700 mb-2">Bio / Sobre mim</label>
          <textarea rows="2" id="editBio" placeholder="Ex: Apaixonado por viagens, fotografia e gastronomia local..." class="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-sm focus:border-ocean-400 focus:ring-2 focus:ring-ocean-100 outline-none transition-all resize-none"></textarea>
        </div>
        <div class="flex gap-3">
          <button type="submit" class="px-6 py-3 bg-gradient-to-r from-ocean-500 to-turq-500 text-white font-bold rounded-2xl hover:opacity-90 transition-opacity shadow-md text-sm">
            <i class="fas fa-save mr-2"></i>Salvar Alterações
          </button>
          <button type="button" class="px-6 py-3 border-2 border-gray-200 text-gray-600 font-semibold rounded-2xl hover:bg-gray-50 transition-all text-sm">
            Cancelar
          </button>
        </div>
      </form>
    </div>
  </div>

  <script>
    const userData = JSON.parse(localStorage.getItem('goviajante_user') || '{}');
    const trips = JSON.parse(localStorage.getItem('goviajante_trips') || '[]');
    
    // Populate profile
    document.getElementById('profileName').textContent = userData.name || 'Usuário';
    document.getElementById('profileEmail').textContent = userData.email || '';
    document.getElementById('profileAvatar').textContent = (userData.name || 'U')[0].toUpperCase();
    document.getElementById('editName').value = userData.name || '';
    document.getElementById('editEmail').value = userData.email || '';
    
    if (userData.joinedAt) {
      document.getElementById('memberSince').textContent = 'Membro desde ' + new Date(userData.joinedAt).getFullYear();
    }
    
    const badge = document.getElementById('profilePlanBadge');
    if (userData.plan === 'premium') {
      badge.className = 'inline-flex items-center gap-1.5 px-3 py-1 bg-gradient-to-r from-amber-400 to-orange-400 text-white text-xs font-bold rounded-full';
      badge.innerHTML = '<i class="fas fa-crown text-xs"></i> Premium';
    }
    
    document.getElementById('statViagens').textContent = trips.length;
    document.getElementById('statDestinos').textContent = new Set(trips.map(t => t.destination)).size;
    document.getElementById('statKm').textContent = (trips.length * 1240).toLocaleString('pt-BR');
    
    function saveProfile(e) {
      e.preventDefault();
      const newName = document.getElementById('editName').value;
      userData.name = newName;
      localStorage.setItem('goviajante_user', JSON.stringify(userData));
      document.getElementById('profileName').textContent = newName;
      document.getElementById('profileAvatar').textContent = newName[0].toUpperCase();
      alert('Perfil salvo com sucesso! ✅');
    }
  </script>
  `;
  return c.html(dashboardLayout('Meu Perfil', content, 'perfil'));
};
