import { Context } from 'hono'
import { baseHead } from '../lib/layout'

export const upgradePageRoute = (c: Context) => {
  const isNew = c.req.query('new') === '1';
  
  const html = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  ${baseHead('Faça Upgrade para Premium', `
  <style>
    .gradient-bg { background: linear-gradient(135deg, #0ea0e9, #14b8a6); }
    .gradient-text { background: linear-gradient(135deg, #0ea0e9, #14b8a6); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
    .upgrade-bg { background: linear-gradient(180deg, #eff8ff 0%, #f0fdfa 50%, #fff 100%); }
    .card-glow:hover { box-shadow: 0 20px 60px rgba(14,160,233,0.2); transform: translateY(-4px); }
    .card-glow { transition: all 0.4s ease; }
    .popular { background: linear-gradient(135deg, #0ea0e9, #14b8a6); }
    .floating { animation: float 5s ease-in-out infinite; }
    @keyframes float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
    .check { color: #14b8a6; }
    .x-mark { color: #d1d5db; }
    .pulse-btn { animation: pulseBg 2s ease-in-out infinite; }
    @keyframes pulseBg { 0%,100% { box-shadow: 0 0 0 0 rgba(14,160,233,0.3); } 50% { box-shadow: 0 0 0 12px rgba(14,160,233,0); } }
    .feature-card:hover { border-color: #0ea0e9; background: #eff8ff; }
    .feature-card { transition: all 0.2s; }
  </style>
  `)}
</head>
<body class="upgrade-bg font-sans min-h-screen">

  <!-- Header -->
  <div class="bg-white border-b border-gray-100 px-4 py-4 flex items-center justify-between shadow-sm">
    <a href="/dashboard" class="flex items-center gap-2">
      <div class="w-8 h-8 rounded-xl gradient-bg flex items-center justify-center">
        <i class="fas fa-paper-plane text-white text-sm"></i>
      </div>
      <span class="font-bold text-lg text-gray-800">GoViajante</span>
    </a>
    <a href="/dashboard" class="text-sm text-gray-500 hover:text-gray-700 flex items-center gap-1">
      <i class="fas fa-arrow-left text-xs"></i> Voltar
    </a>
  </div>

  <div class="max-w-6xl mx-auto px-4 py-12">
    <!-- Hero -->
    <div class="text-center mb-12">
      ${isNew ? `
      <div class="inline-flex items-center gap-2 px-4 py-2 bg-emerald-50 text-emerald-700 rounded-full text-sm font-semibold mb-4 border border-emerald-200">
        <i class="fas fa-check-circle text-emerald-500"></i> Conta criada com sucesso!
      </div>` : ''}
      
      <div class="text-7xl mb-6 floating">👑</div>
      <h1 class="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
        Desbloqueie o GoViajante <span class="gradient-text">Premium</span>
      </h1>
      <p class="text-xl text-gray-500 max-w-2xl mx-auto mb-8">
        Tudo que você precisa para viagens perfeitas, sem limites, com IA de última geração
      </p>

      <!-- Billing Toggle -->
      <div class="inline-flex items-center gap-4 bg-white rounded-2xl px-6 py-3 shadow-sm border border-gray-100">
        <span id="monthlyLabel" class="text-sm font-semibold text-gray-600">Mensal</span>
        <button onclick="togglePlan()" id="planToggle" class="relative w-14 h-7 gradient-bg rounded-full transition-all">
          <div id="planDot" class="absolute top-1 right-1 w-5 h-5 bg-white rounded-full shadow transition-transform"></div>
        </button>
        <span id="annualLabel" class="text-sm font-bold text-ocean-600">Anual</span>
        <span class="bg-emerald-100 text-emerald-700 text-xs font-bold px-2 py-0.5 rounded-full">-30%</span>
      </div>
    </div>

    <!-- Pricing Cards -->
    <div class="grid md:grid-cols-3 gap-6 mb-16">
      <!-- Free -->
      <div class="bg-white rounded-3xl p-7 border-2 border-gray-200 card-glow">
        <h3 class="text-lg font-bold text-gray-700 mb-1">Gratuito</h3>
        <p class="text-gray-400 text-sm mb-5">Para começar a explorar</p>
        <div class="mb-6">
          <span class="text-4xl font-black text-gray-700">R$0</span>
          <span class="text-gray-400 text-sm ml-1">/sempre</span>
        </div>
        <ul class="space-y-3 mb-7">
          ${[
            [true, '2 planejamentos/mês'],
            [true, 'Máximo 3 dias'],
            [true, '2 destinos sugeridos'],
            [false, 'Exportação PDF'],
            [false, 'Controle financeiro'],
            [false, 'Eventos locais'],
            [false, 'IA Concierge'],
          ].map(([ok, l]) => `
          <li class="flex items-center gap-2.5 text-sm ${ok ? 'text-gray-700' : 'text-gray-400'}">
            <i class="fas fa-${ok ? 'check check' : 'times x-mark'} w-4"></i>${l}
          </li>`).join('')}
        </ul>
        <a href="/dashboard" class="block w-full py-3 text-center bg-gray-100 text-gray-600 font-bold rounded-2xl hover:bg-gray-200 transition-colors text-sm">
          Continuar Grátis
        </a>
      </div>

      <!-- Monthly Premium -->
      <div class="popular rounded-3xl p-7 text-white relative overflow-hidden card-glow" id="monthlyCard">
        <div class="absolute top-4 right-4 bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold border border-white/30">
          ⭐ Popular
        </div>
        <h3 class="text-lg font-bold mb-1">Premium Mensal</h3>
        <p class="text-white/70 text-sm mb-5">Flexibilidade total</p>
        <div class="mb-6">
          <span class="text-4xl font-black" id="monthlyPrice">R$39</span>
          <span class="text-white/70 text-sm ml-1">/mês</span>
        </div>
        <ul class="space-y-3 mb-7">
          ${[
            'Planejamentos ilimitados',
            'Roteiros sem limite de dias',
            'Destinos ilimitados',
            'Exportação em PDF',
            'Controle financeiro',
            'Eventos e promoções',
            'IA Concierge 24/7',
            'Alertas de preços',
            'Modo colaborativo',
            'Histórico completo',
          ].map(l => `
          <li class="flex items-center gap-2.5 text-sm">
            <i class="fas fa-check w-4 text-turq-200"></i>${l}
          </li>`).join('')}
        </ul>
        <button onclick="subscribePremium('monthly')" class="pulse-btn block w-full py-3.5 text-center bg-white text-ocean-600 font-bold rounded-2xl hover:bg-ocean-50 transition-colors text-sm shadow-lg">
          <i class="fas fa-crown mr-1 text-amber-400"></i> Assinar Premium
        </button>
      </div>

      <!-- Annual Premium -->
      <div class="bg-white rounded-3xl p-7 border-2 border-ocean-200 card-glow relative" id="annualCard">
        <div class="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-amber-400 to-orange-400 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-md whitespace-nowrap">
          💰 Economize R$139/ano
        </div>
        <h3 class="text-lg font-bold text-gray-800 mt-3 mb-1">Premium Anual</h3>
        <p class="text-gray-400 text-sm mb-5">Melhor custo-benefício</p>
        <div class="mb-2">
          <span class="text-4xl font-black text-gray-800" id="annualPrice">R$27</span>
          <span class="text-gray-400 text-sm ml-1">/mês</span>
        </div>
        <p class="text-sm text-gray-400 mb-6" id="annualTotal">Cobrado R$329/ano</p>
        <ul class="space-y-3 mb-7">
          ${[
            'Tudo do Premium Mensal',
            '+ 3 meses grátis',
            '+ Suporte prioritário',
            '+ Roteiros exclusivos',
          ].map(l => `
          <li class="flex items-center gap-2.5 text-sm text-gray-700">
            <i class="fas fa-check w-4 text-turq-500"></i>${l}
          </li>`).join('')}
        </ul>
        <button onclick="subscribePremium('annual')" class="block w-full py-3.5 text-center bg-gradient-to-r from-ocean-500 to-turq-500 text-white font-bold rounded-2xl hover:opacity-90 transition-opacity text-sm shadow-lg">
          <i class="fas fa-crown mr-1 text-yellow-300"></i> Assinar Anual
        </button>
      </div>
    </div>

    <!-- Features Grid -->
    <div class="mb-16">
      <h2 class="text-3xl font-bold text-center text-gray-900 mb-10">O que você vai desbloquear</h2>
      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        ${[
          { icon: 'fa-infinity', color: 'from-ocean-400 to-ocean-600', title: 'Viagens Ilimitadas', desc: 'Planeje quantas viagens quiser sem restrições mensais' },
          { icon: 'fa-file-pdf', color: 'from-red-400 to-rose-500', title: 'Exportação PDF', desc: 'Baixe seu roteiro em PDF elegante para usar offline' },
          { icon: 'fa-chart-line', color: 'from-turq-400 to-turq-600', title: 'Dashboard Financeiro', desc: 'Controle total de gastos com gráficos e insights' },
          { icon: 'fa-bell', color: 'from-amber-400 to-orange-500', title: 'Alertas em Tempo Real', desc: 'Notificações de preços, eventos e promoções exclusivas' },
          { icon: 'fa-robot', color: 'from-purple-400 to-purple-600', title: 'IA Concierge 24/7', desc: 'Assistente pessoal disponível durante toda sua viagem' },
          { icon: 'fa-users', color: 'from-pink-400 to-rose-500', title: 'Modo Colaborativo', desc: 'Planeje viagens em grupo em tempo real com amigos' },
          { icon: 'fa-ticket-alt', color: 'from-emerald-400 to-emerald-600', title: 'Eventos Locais', desc: 'Descubra shows, festivais e experiências únicas' },
          { icon: 'fa-history', color: 'from-blue-400 to-blue-600', title: 'Histórico Completo', desc: 'Acesse todos seus roteiros e dados anteriores' },
          { icon: 'fa-map-marked-alt', color: 'from-cyan-400 to-cyan-600', title: 'Destinos Ilimitados', desc: 'Explore qualquer destino do mundo com a IA' },
        ].map(f => `
        <div class="feature-card bg-white rounded-2xl p-5 border-2 border-gray-100 cursor-pointer">
          <div class="w-12 h-12 rounded-xl bg-gradient-to-br ${f.color} flex items-center justify-center mb-4 shadow-md">
            <i class="fas ${f.icon} text-white"></i>
          </div>
          <h3 class="font-bold text-gray-800 mb-1.5">${f.title}</h3>
          <p class="text-gray-500 text-sm">${f.desc}</p>
        </div>`).join('')}
      </div>
    </div>

    <!-- Testimonials -->
    <div class="bg-white rounded-3xl border border-gray-100 p-8 mb-16 shadow-sm">
      <h2 class="text-2xl font-bold text-center text-gray-900 mb-8">Viajantes Premium adoram</h2>
      <div class="grid md:grid-cols-3 gap-6">
        ${[
          { name: 'Fernanda Costa', role: 'São Paulo', text: 'O controle de gastos me salvou na viagem para Europa! Economizei muito comparado ao orçamento.', avatar: 'FC' },
          { name: 'Rodrigo Mendes', role: 'Porto Alegre', text: 'A IA Concierge respondeu todas minhas dúvidas em tempo real durante a viagem. Fantástico!', avatar: 'RM' },
          { name: 'Camila Santos', role: 'Recife', text: 'Recebi alerta de queda de 30% no preço de voo para Lisboa. Comprei na hora e economizei R$1.200!', avatar: 'CS' },
        ].map(t => `
        <div class="text-center">
          <div class="flex justify-center mb-3">
            <div class="w-12 h-12 rounded-full gradient-bg flex items-center justify-center text-white font-bold shadow-md">${t.avatar}</div>
          </div>
          <p class="text-gray-600 text-sm italic mb-3">"${t.text}"</p>
          <p class="font-semibold text-gray-800 text-sm">${t.name}</p>
          <p class="text-gray-400 text-xs">${t.role}</p>
        </div>`).join('')}
      </div>
    </div>

    <!-- FAQ -->
    <div class="max-w-2xl mx-auto mb-16">
      <h2 class="text-2xl font-bold text-center text-gray-900 mb-8">Perguntas frequentes</h2>
      <div class="space-y-3" id="faqList">
        ${[
          { q: 'Posso cancelar quando quiser?', a: 'Sim! Você pode cancelar sua assinatura a qualquer momento. Seus dados são mantidos por 30 dias após o cancelamento.' },
          { q: 'Como funciona o plano anual?', a: 'No plano anual, você paga R$329 uma vez por ano (equivalente a R$27/mês) e economiza R$139 comparado ao mensal.' },
          { q: 'Os dados das viagens ficam salvos?', a: 'Sim! Todos seus roteiros, gastos e histórico ficam salvos enquanto você mantiver a assinatura ativa.' },
          { q: 'A IA funciona para destinos internacionais?', a: 'Sim! Nossa IA tem dados de mais de 180 destinos nacionais e internacionais, incluindo cotações, dicas locais e eventos.' },
        ].map((f, i) => `
        <div class="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
          <button onclick="toggleFaq(${i})" class="w-full text-left px-6 py-4 flex items-center justify-between font-semibold text-gray-800 hover:bg-gray-50 transition-colors text-sm">
            ${f.q}
            <i class="fas fa-chevron-down text-gray-400 transition-transform faq-icon" id="faqIcon${i}"></i>
          </button>
          <div id="faqAns${i}" class="hidden px-6 pb-4 text-sm text-gray-500 leading-relaxed">${f.a}</div>
        </div>`).join('')}
      </div>
    </div>

    <!-- Final CTA -->
    <div class="gradient-bg rounded-3xl p-10 text-center text-white relative overflow-hidden">
      <div class="absolute inset-0 opacity-10">
        <div class="absolute top-5 left-10 w-32 h-32 bg-white rounded-full blur-2xl"></div>
        <div class="absolute bottom-5 right-10 w-40 h-40 bg-white rounded-full blur-2xl"></div>
      </div>
      <div class="relative">
        <div class="text-5xl mb-4">✈️</div>
        <h2 class="text-3xl font-bold mb-3">Comece agora mesmo</h2>
        <p class="text-white/80 mb-6">Junte-se a 10.000+ viajantes Premium</p>
        <button onclick="subscribePremium('annual')" class="px-10 py-4 bg-white text-ocean-600 font-bold rounded-2xl hover:bg-ocean-50 transition-all shadow-xl text-lg pulse-btn">
          <i class="fas fa-crown mr-2 text-amber-400"></i> Assinar Premium
        </button>
        <p class="text-white/60 text-sm mt-3">Cancele quando quiser • Sem compromisso</p>
      </div>
    </div>
  </div>

  <script>
    let isAnnual = true;
    
    function togglePlan() {
      isAnnual = !isAnnual;
      const dot = document.getElementById('planDot');
      const toggle = document.getElementById('planToggle');
      const monthlyLabel = document.getElementById('monthlyLabel');
      const annualLabel = document.getElementById('annualLabel');
      
      if (isAnnual) {
        dot.style.transform = 'translateX(0)';
        toggle.style.background = 'linear-gradient(135deg, #0ea0e9, #14b8a6)';
        annualLabel.className = 'text-sm font-bold text-ocean-600';
        monthlyLabel.className = 'text-sm font-semibold text-gray-600';
        document.getElementById('monthlyPrice').textContent = 'R$27';
        document.getElementById('annualTotal').textContent = 'Cobrado R$329/ano';
      } else {
        dot.style.transform = 'translateX(-28px)';
        toggle.style.background = '#94a3b8';
        monthlyLabel.className = 'text-sm font-bold text-ocean-600';
        annualLabel.className = 'text-sm font-semibold text-gray-600';
        document.getElementById('monthlyPrice').textContent = 'R$39';
        document.getElementById('annualTotal').textContent = 'Cobrado mensalmente';
      }
    }
    
    function toggleFaq(i) {
      const ans = document.getElementById('faqAns' + i);
      const icon = document.getElementById('faqIcon' + i);
      ans.classList.toggle('hidden');
      icon.style.transform = ans.classList.contains('hidden') ? '' : 'rotate(180deg)';
    }
    
    async function subscribePremium(type) {
      const btn = event.target.closest('button') || event.target;
      const original = btn.innerHTML;
      btn.innerHTML = '<i class="fas fa-circle-notch fa-spin mr-2"></i>Processando...';
      btn.disabled = true;
      
      await new Promise(r => setTimeout(r, 1800));
      
      // Simulate successful subscription
      const userData = JSON.parse(localStorage.getItem('goviajante_user') || '{}');
      userData.plan = 'premium';
      userData.subscriptionType = type;
      userData.subscribedAt = new Date().toISOString();
      localStorage.setItem('goviajante_user', JSON.stringify(userData));
      
      btn.innerHTML = '<i class="fas fa-check mr-2"></i>Assinado com sucesso!';
      btn.style.background = '#14b8a6';
      
      setTimeout(() => {
        window.location.href = '/dashboard';
      }, 1500);
    }
  </script>
</body>
</html>`;
  return c.html(html);
};
