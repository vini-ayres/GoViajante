import { Context } from 'hono'
import { dashboardLayout } from '../lib/layout'

export const settingsPage = (c: Context) => {
  const content = `
  <script>(function(){const u=localStorage.getItem('goviajante_user');if(!u)window.location.href='/login';})()</script>
  
  <div class="max-w-2xl mx-auto">
    <div class="mb-6">
      <h2 class="text-2xl font-bold text-gray-900">Configurações</h2>
      <p class="text-gray-500 text-sm mt-1">Personalize sua experiência no GoViajante</p>
    </div>

    <div class="space-y-5">
      ${[
        { title: '🔔 Notificações', items: [
          { label: 'Alertas de preços de voos', sub: 'Receba quando o preço baixar', on: true },
          { label: 'Novos eventos no destino', sub: 'Shows, festivais e eventos culturais', on: true },
          { label: 'Newsletter semanal', sub: 'Inspirações e dicas de viagem', on: false },
          { label: 'Ofertas exclusivas', sub: 'Promoções personalizadas para você', on: true },
        ]},
        { title: '🔒 Privacidade', items: [
          { label: 'Perfil público', sub: 'Outros viajantes podem ver seu perfil', on: false },
          { label: 'Compartilhar roteiros', sub: 'Permitir compartilhamento social', on: true },
          { label: 'Analytics de uso', sub: 'Ajude a melhorar o GoViajante', on: true },
        ]},
        { title: '🎨 Aparência', items: [
          { label: 'Animações suaves', sub: 'Efeitos visuais e transições', on: true },
          { label: 'Ícones coloridos', sub: 'Ícones temáticos por categoria', on: true },
        ]},
      ].map(section => `
      <div class="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
        <h3 class="font-bold text-gray-800 mb-4">${section.title}</h3>
        <div class="space-y-4">
          ${section.items.map(item => `
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-semibold text-gray-800">${item.label}</p>
              <p class="text-xs text-gray-400 mt-0.5">${item.sub}</p>
            </div>
            <label class="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" class="sr-only peer" ${item.on ? 'checked' : ''}>
              <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-5 after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-ocean-500"></div>
            </label>
          </div>`).join('')}
        </div>
      </div>`).join('')}
      
      <!-- Language & Currency -->
      <div class="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
        <h3 class="font-bold text-gray-800 mb-4">🌐 Idioma e Moeda</h3>
        <div class="grid sm:grid-cols-2 gap-4">
          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-2">Idioma</label>
            <select class="w-full border-2 border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:border-ocean-400 outline-none">
              <option>🇧🇷 Português (Brasil)</option>
              <option>🇺🇸 English</option>
              <option>🇪🇸 Español</option>
            </select>
          </div>
          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-2">Moeda</label>
            <select class="w-full border-2 border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:border-ocean-400 outline-none">
              <option>🇧🇷 BRL - Real Brasileiro</option>
              <option>🇺🇸 USD - Dólar Americano</option>
              <option>🇪🇺 EUR - Euro</option>
            </select>
          </div>
        </div>
      </div>
      
      <!-- Danger Zone -->
      <div class="bg-red-50 rounded-2xl border border-red-200 p-6">
        <h3 class="font-bold text-red-700 mb-1">⚠️ Zona de Perigo</h3>
        <p class="text-sm text-red-500 mb-4">Estas ações são irreversíveis</p>
        <div class="flex flex-col sm:flex-row gap-3">
          <button onclick="if(confirm('Limpar todos os dados? Esta ação não pode ser desfeita.')){localStorage.clear();window.location.href='/';}" class="px-4 py-2.5 border-2 border-red-300 text-red-600 text-sm font-semibold rounded-xl hover:bg-red-100 transition-all">
            <i class="fas fa-trash mr-2"></i>Limpar dados locais
          </button>
          <button onclick="if(confirm('Tem certeza que deseja excluir sua conta? Esta ação é irreversível.')){localStorage.clear();window.location.href='/';}" class="px-4 py-2.5 bg-red-500 text-white text-sm font-semibold rounded-xl hover:bg-red-600 transition-all">
            <i class="fas fa-user-times mr-2"></i>Excluir conta
          </button>
        </div>
      </div>
    </div>
  </div>
  `;
  return c.html(dashboardLayout('Configurações', content, 'config'));
};

export const planPage = (c: Context) => {
  const content = `
  <script>(function(){const u=localStorage.getItem('goviajante_user');if(!u)window.location.href='/login';})()</script>
  
  <div class="max-w-3xl mx-auto">
    <div class="mb-6">
      <h2 class="text-2xl font-bold text-gray-900">Plano & Assinatura</h2>
      <p class="text-gray-500 text-sm mt-1">Gerencie sua assinatura e benefícios</p>
    </div>
    <div id="planContent"><!-- Populated by JS --></div>
  </div>

  <script>
    const userData = JSON.parse(localStorage.getItem('goviajante_user') || '{}');
    const isPremium = userData.plan === 'premium';
    
    document.getElementById('planContent').innerHTML = isPremium ? \`
    <div class="bg-gradient-to-br from-ocean-500 to-turq-500 rounded-3xl p-8 text-white mb-6 relative overflow-hidden shadow-xl">
      <div class="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full"></div>
      <div class="absolute -bottom-10 -left-10 w-32 h-32 bg-white/10 rounded-full"></div>
      <div class="relative">
        <div class="flex items-center gap-3 mb-4">
          <i class="fas fa-crown text-3xl text-yellow-300"></i>
          <div>
            <h3 class="text-2xl font-bold">Plano Premium Ativo</h3>
            <p class="text-white/80 text-sm">Renovação em 15/08/2026</p>
          </div>
        </div>
        <div class="grid grid-cols-3 gap-4 mt-6">
          <div class="bg-white/15 rounded-2xl p-4 text-center backdrop-blur-sm">
            <p class="text-2xl font-bold">∞</p>
            <p class="text-white/70 text-xs">Viagens/mês</p>
          </div>
          <div class="bg-white/15 rounded-2xl p-4 text-center backdrop-blur-sm">
            <p class="text-2xl font-bold">R$39</p>
            <p class="text-white/70 text-xs">por mês</p>
          </div>
          <div class="bg-white/15 rounded-2xl p-4 text-center backdrop-blur-sm">
            <p class="text-2xl font-bold">11</p>
            <p class="text-white/70 text-xs">recursos exclusivos</p>
          </div>
        </div>
      </div>
    </div>
    
    <div class="grid sm:grid-cols-2 gap-5 mb-6">
      <div class="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
        <h4 class="font-bold text-gray-800 mb-4">Seus benefícios ativos</h4>
        <ul class="space-y-2.5">
          \${['Planejamentos ilimitados','Roteiros sem limite de dias','Exportação PDF','Controle financeiro','IA Concierge 24/7','Eventos e promoções','Alertas de preços','Modo colaborativo'].map(f => \`
          <li class="flex items-center gap-2.5 text-sm text-gray-700">
            <i class="fas fa-check w-4 text-turq-500"></i>\${f}
          </li>\`).join('')}
        </ul>
      </div>
      <div class="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
        <h4 class="font-bold text-gray-800 mb-4">Faturamento</h4>
        <div class="space-y-3">
          <div class="flex justify-between text-sm"><span class="text-gray-500">Próxima cobrança</span><span class="font-semibold">15/08/2026</span></div>
          <div class="flex justify-between text-sm"><span class="text-gray-500">Valor</span><span class="font-semibold">R$39,00</span></div>
          <div class="flex justify-between text-sm"><span class="text-gray-500">Método</span><span class="font-semibold">•••• 4242</span></div>
          <div class="flex justify-between text-sm">
            <span class="text-gray-500">Status</span>
            <span class="font-semibold text-emerald-600 flex items-center gap-1">
              <span class="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></span>Ativo
            </span>
          </div>
        </div>
        <button onclick="cancelSubscription()" class="mt-4 w-full py-2 border-2 border-red-200 text-red-500 text-sm font-medium rounded-xl hover:bg-red-50 transition-all">
          Cancelar assinatura
        </button>
      </div>
    </div>
    \` : \`
    <div class="bg-white rounded-3xl border border-gray-100 p-8 shadow-sm mb-6 text-center">
      <div class="text-6xl mb-4">🆓</div>
      <h3 class="text-2xl font-bold text-gray-900 mb-2">Plano Gratuito</h3>
      <p class="text-gray-500 mb-3">Você usou <strong>\${userData.tripsThisMonth || 0}</strong> de 2 planejamentos este mês</p>
      <div class="max-w-xs mx-auto bg-gray-100 rounded-full h-3 mb-6 overflow-hidden">
        <div class="h-3 rounded-full bg-gradient-to-r from-ocean-400 to-turq-400 transition-all" style="width:\${((userData.tripsThisMonth||0)/2)*100}%"></div>
      </div>
      <a href="/upgrade" class="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-amber-400 to-orange-400 text-white font-bold rounded-2xl hover:opacity-90 transition-opacity shadow-lg text-lg">
        <i class="fas fa-crown"></i> Fazer Upgrade para Premium
      </a>
      <p class="text-gray-400 text-sm mt-3">A partir de R$27/mês no plano anual</p>
    </div>
    
    <!-- Comparison table -->
    <div class="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
      <h4 class="font-bold text-gray-800 mb-4 text-center">O que você ganha no Premium</h4>
      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead>
            <tr class="border-b border-gray-100">
              <th class="text-left py-2 text-gray-500 font-medium">Recurso</th>
              <th class="text-center py-2 text-gray-500 font-medium">Grátis</th>
              <th class="text-center py-2 text-ocean-600 font-bold">Premium</th>
            </tr>
          </thead>
          <tbody>
            \${[
              ['Planejamentos/mês', '2', '∞'],
              ['Dias por roteiro', '3 dias', '∞ dias'],
              ['Destinos sugeridos', '2', '∞'],
              ['Exportação PDF', '✗', '✓'],
              ['Controle financeiro', '✗', '✓'],
              ['IA Concierge', '✗', '✓'],
              ['Eventos locais', '✗', '✓'],
              ['Alertas de preços', '✗', '✓'],
            ].map(([f, free, prem]) => \`
            <tr class="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
              <td class="py-3 text-gray-700">\${f}</td>
              <td class="py-3 text-center text-gray-400">\${free}</td>
              <td class="py-3 text-center text-turq-500 font-bold">\${prem}</td>
            </tr>
            \`).join('')}
          </tbody>
        </table>
      </div>
    </div>
    \`;
    
    function cancelSubscription() {
      if (!confirm('Tem certeza que deseja cancelar? Você perderá todos os benefícios Premium.')) return;
      const user = JSON.parse(localStorage.getItem('goviajante_user') || '{}');
      user.plan = 'free';
      localStorage.setItem('goviajante_user', JSON.stringify(user));
      window.location.reload();
    }
  </script>
  `;
  return c.html(dashboardLayout('Plano & Assinatura', content, 'plano'));
};
