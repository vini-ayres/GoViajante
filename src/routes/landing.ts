import { Context } from 'hono'
import { baseHead } from '../lib/layout'

export const landingPage = (c: Context) => {
  const html = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  ${baseHead('Planeje a Viagem Perfeita com IA', `
  <style>
    * { scroll-behavior: smooth; }
    .hero-bg {
      background: linear-gradient(135deg, rgba(7,87,133,0.7) 0%, rgba(13,148,136,0.5) 100%),
        url('https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=1920&q=80') center/cover no-repeat;
    }
    .gradient-text { background: linear-gradient(135deg, #0ea0e9, #14b8a6); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
    .gradient-bg { background: linear-gradient(135deg, #0ea0e9, #14b8a6); }
    .card-glow:hover { box-shadow: 0 20px 60px rgba(14,160,233,0.2); transform: translateY(-6px); }
    .card-glow { transition: all 0.4s cubic-bezier(0.4,0,0.2,1); }
    .floating { animation: float 6s ease-in-out infinite; }
    @keyframes float { 0%,100% { transform: translateY(0px); } 50% { transform: translateY(-12px); } }
    .fade-in { opacity: 0; transform: translateY(30px); transition: all 0.8s ease; }
    .fade-in.visible { opacity: 1; transform: translateY(0); }
    .typing-cursor::after { content: '|'; animation: blink 1s infinite; color: #0ea0e9; }
    @keyframes blink { 0%,100% { opacity: 1; } 50% { opacity: 0; } }
    .parallax-section { background-attachment: fixed; }
    .glass { backdrop-filter: blur(12px); background: rgba(255,255,255,0.85); }
    .pulse-ring { animation: pulseRing 2s infinite; }
    @keyframes pulseRing { 0% { box-shadow: 0 0 0 0 rgba(14,160,233,0.3); } 70% { box-shadow: 0 0 0 15px rgba(14,160,233,0); } 100% { box-shadow: 0 0 0 0 rgba(14,160,233,0); } }
    .section-wave { position: relative; }
    .section-wave::before { content: ''; position: absolute; bottom: 0; left: 0; right: 0; height: 60px; background: white; clip-path: ellipse(55% 100% at 50% 100%); }
    nav.scrolled { box-shadow: 0 4px 30px rgba(0,0,0,0.08); background: rgba(255,255,255,0.95) !important; }
    .star-rating { color: #f59e0b; }
    .price-popular { background: linear-gradient(135deg, #0ea0e9, #14b8a6); }
    .check-icon { color: #14b8a6; }
    .x-icon { color: #d1d5db; }
    @keyframes slideUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
    .ai-demo-item { animation: slideUp 0.5s ease forwards; opacity: 0; }
    .hero-stats { backdrop-filter: blur(10px); background: rgba(255,255,255,0.15); border: 1px solid rgba(255,255,255,0.3); }
  </style>
  `)}
</head>
<body class="font-sans bg-white overflow-x-hidden">

<!-- NAVBAR -->
<nav id="navbar" class="fixed top-0 left-0 right-0 z-50 transition-all duration-300 py-4">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
    <a href="/" class="flex items-center gap-2.5">
      <div class="w-10 h-10 rounded-xl gradient-bg flex items-center justify-center shadow-lg">
        <i class="fas fa-paper-plane text-white"></i>
      </div>
      <span class="font-bold text-xl text-white drop-shadow-sm">GoViajante</span>
    </a>
    <div class="hidden md:flex items-center gap-8">
      <a href="#como-funciona" class="text-white/90 hover:text-white text-sm font-medium transition-colors">Como Funciona</a>
      <a href="#beneficios" class="text-white/90 hover:text-white text-sm font-medium transition-colors">Benefícios</a>
      <a href="#planos" class="text-white/90 hover:text-white text-sm font-medium transition-colors">Planos</a>
      <a href="#depoimentos" class="text-white/90 hover:text-white text-sm font-medium transition-colors">Depoimentos</a>
    </div>
    <div class="flex items-center gap-3">
      <a href="/login" class="text-white/90 hover:text-white text-sm font-medium transition-colors hidden sm:block">Entrar</a>
      <a href="/register" class="px-5 py-2.5 bg-white text-ocean-600 text-sm font-bold rounded-xl hover:bg-ocean-50 transition-all shadow-lg">
        Começar Grátis
      </a>
    </div>
  </div>
</nav>

<!-- HERO SECTION -->
<section class="hero-bg min-h-screen flex items-center relative overflow-hidden section-wave">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 pt-24 pb-32 w-full">
    <div class="grid lg:grid-cols-2 gap-12 items-center">
      <!-- Left Content -->
      <div class="text-white">
        <div class="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium mb-6 border border-white/30">
          <span class="w-2 h-2 bg-turq-400 rounded-full animate-pulse"></span>
          IA de última geração para viagens
        </div>
        <h1 class="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
          Planeje a viagem <br>
          <span class="text-turq-300">perfeita</span> com <br>
          inteligência artificial
        </h1>
        <p class="text-lg text-white/85 mb-8 leading-relaxed max-w-lg">
          Descreva seu sonho de viagem e nossa IA cria um roteiro personalizado completo — com hospedagem, restaurantes, passeios e controle de orçamento.
        </p>
        <div class="flex flex-col sm:flex-row gap-4 mb-12">
          <a href="/register" class="px-8 py-4 bg-white text-ocean-600 font-bold rounded-2xl hover:bg-ocean-50 transition-all shadow-xl text-center text-lg pulse-ring">
            <i class="fas fa-magic mr-2"></i>Criar Minha Viagem
          </a>
          <a href="#demo" class="px-8 py-4 bg-white/15 text-white font-semibold rounded-2xl hover:bg-white/25 transition-all border border-white/30 text-center backdrop-blur-sm">
            <i class="fas fa-play mr-2"></i>Ver Demo
          </a>
        </div>
        <!-- Stats -->
        <div class="flex flex-wrap gap-4">
          <div class="hero-stats rounded-2xl px-5 py-3 text-center">
            <div class="text-2xl font-bold">50K+</div>
            <div class="text-xs text-white/70">Viagens planejadas</div>
          </div>
          <div class="hero-stats rounded-2xl px-5 py-3 text-center">
            <div class="text-2xl font-bold">98%</div>
            <div class="text-xs text-white/70">Satisfação</div>
          </div>
          <div class="hero-stats rounded-2xl px-5 py-3 text-center">
            <div class="text-2xl font-bold">180+</div>
            <div class="text-xs text-white/70">Destinos</div>
          </div>
        </div>
      </div>

      <!-- Right — AI Demo Card -->
      <div id="demo" class="relative">
        <div class="glass rounded-3xl p-6 shadow-2xl max-w-md mx-auto floating border border-white/30">
          <div class="flex items-center gap-3 mb-5">
            <div class="w-10 h-10 gradient-bg rounded-xl flex items-center justify-center shadow-lg">
              <i class="fas fa-robot text-white"></i>
            </div>
            <div>
              <p class="font-bold text-gray-800 text-sm">Assistente GoViajante</p>
              <div class="flex items-center gap-1.5">
                <div class="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
                <span class="text-xs text-gray-500">Online agora</span>
              </div>
            </div>
          </div>
          
          <!-- Demo Chat -->
          <div class="space-y-3 mb-5">
            <div class="bg-ocean-50 rounded-2xl rounded-tl-sm p-3">
              <p class="text-sm text-gray-700">Olá! Vou planejar sua viagem dos sonhos. Qual é seu orçamento?</p>
            </div>
            <div class="bg-white rounded-2xl rounded-tr-sm p-3 ml-8 shadow-sm border border-gray-100">
              <p class="text-sm text-gray-700">R$ 5.000 para 7 dias, saindo de São Paulo 🌴</p>
            </div>
            <div id="aiResponse" class="bg-ocean-50 rounded-2xl rounded-tl-sm p-3" style="display:none">
              <p class="text-sm text-gray-700" id="aiText"></p>
            </div>
          </div>
          
          <!-- Suggestions -->
          <div id="destSuggestions" class="hidden space-y-2 mb-4">
            <p class="text-xs font-semibold text-gray-500 uppercase tracking-wide">Destinos sugeridos</p>
            <div class="grid grid-cols-3 gap-2">
              <div class="bg-gradient-to-br from-ocean-50 to-turq-50 rounded-xl p-2 text-center border border-ocean-100">
                <div class="text-lg">🏖️</div>
                <p class="text-xs font-semibold text-gray-700">Maceió</p>
                <p class="text-xs text-ocean-500">R$ 4.200</p>
              </div>
              <div class="bg-gradient-to-br from-ocean-50 to-turq-50 rounded-xl p-2 text-center border border-ocean-100">
                <div class="text-lg">🌊</div>
                <p class="text-xs font-semibold text-gray-700">Floripa</p>
                <p class="text-xs text-ocean-500">R$ 4.800</p>
              </div>
              <div class="bg-gradient-to-br from-ocean-50 to-turq-50 rounded-xl p-2 text-center border border-ocean-100">
                <div class="text-lg">🏞️</div>
                <p class="text-xs font-semibold text-gray-700">Chapada</p>
                <p class="text-xs text-ocean-500">R$ 3.900</p>
              </div>
            </div>
          </div>

          <div class="flex gap-2">
            <input type="text" placeholder="Digite sua mensagem..." id="demoInput" class="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-ocean-400 focus:ring-2 focus:ring-ocean-100">
            <button onclick="sendDemoMessage()" class="gradient-bg text-white px-4 py-2.5 rounded-xl hover:opacity-90 transition-opacity shadow-md">
              <i class="fas fa-paper-plane text-sm"></i>
            </button>
          </div>
        </div>
        
        <!-- Floating badges -->
        <div class="absolute -top-4 -right-4 bg-white rounded-2xl shadow-lg p-3 flex items-center gap-2 border border-gray-100">
          <div class="text-2xl">✈️</div>
          <div>
            <p class="text-xs font-bold text-gray-800">Roteiro criado!</p>
            <p class="text-xs text-gray-500">7 dias • 3 cidades</p>
          </div>
        </div>
        <div class="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-lg p-3 flex items-center gap-2 border border-gray-100">
          <div class="w-8 h-8 bg-emerald-100 rounded-xl flex items-center justify-center">
            <i class="fas fa-check text-emerald-500 text-xs"></i>
          </div>
          <div>
            <p class="text-xs font-bold text-gray-800">Economia de 28%</p>
            <p class="text-xs text-gray-500">vs. agência tradicional</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- COMO FUNCIONA -->
<section id="como-funciona" class="py-24 bg-white">
  <div class="max-w-7xl mx-auto px-4 sm:px-6">
    <div class="text-center mb-16 fade-in">
      <span class="text-ocean-500 font-semibold text-sm uppercase tracking-wider">Simples como 1, 2, 3</span>
      <h2 class="text-4xl font-bold text-gray-900 mt-2 mb-4">Como o GoViajante funciona</h2>
      <p class="text-gray-500 text-lg max-w-2xl mx-auto">Nossa IA analisa milhares de opções em segundos para criar o roteiro ideal para você</p>
    </div>
    
    <div class="grid md:grid-cols-3 gap-8">
      <div class="text-center fade-in card-glow bg-white rounded-3xl p-8 border border-gray-100">
        <div class="w-16 h-16 gradient-bg rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
          <i class="fas fa-comments text-white text-2xl"></i>
        </div>
        <div class="text-5xl font-black text-ocean-100 mb-2">01</div>
        <h3 class="text-xl font-bold text-gray-800 mb-3">Conte seu sonho</h3>
        <p class="text-gray-500 leading-relaxed">Informe seu orçamento, datas, preferências e tipo de viagem em uma conversa natural com a IA</p>
      </div>
      
      <div class="text-center fade-in card-glow bg-white rounded-3xl p-8 border border-gray-100" style="transition-delay: 0.1s">
        <div class="w-16 h-16 gradient-bg rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
          <i class="fas fa-brain text-white text-2xl"></i>
        </div>
        <div class="text-5xl font-black text-ocean-100 mb-2">02</div>
        <h3 class="text-xl font-bold text-gray-800 mb-3">A IA trabalha</h3>
        <p class="text-gray-500 leading-relaxed">Nossa inteligência artificial analisa destinos, preços, clima e avaliações para criar o roteiro perfeito</p>
      </div>
      
      <div class="text-center fade-in card-glow bg-white rounded-3xl p-8 border border-gray-100" style="transition-delay: 0.2s">
        <div class="w-16 h-16 gradient-bg rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
          <i class="fas fa-map-marked-alt text-white text-2xl"></i>
        </div>
        <div class="text-5xl font-black text-ocean-100 mb-2">03</div>
        <h3 class="text-xl font-bold text-gray-800 mb-3">Viaje com confiança</h3>
        <p class="text-gray-500 leading-relaxed">Receba um roteiro completo dia a dia com hospedagens, restaurantes, passeios e controle de gastos</p>
      </div>
    </div>
  </div>
</section>

<!-- BENEFÍCIOS -->
<section id="beneficios" class="py-24 bg-gradient-to-b from-ocean-50/30 to-white">
  <div class="max-w-7xl mx-auto px-4 sm:px-6">
    <div class="text-center mb-16 fade-in">
      <span class="text-ocean-500 font-semibold text-sm uppercase tracking-wider">Por que escolher</span>
      <h2 class="text-4xl font-bold text-gray-900 mt-2 mb-4">Tudo que você precisa para viajar</h2>
      <p class="text-gray-500 text-lg max-w-2xl mx-auto">Uma plataforma completa que transforma seu planejamento de viagem em uma experiência mágica</p>
    </div>
    
    <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      ${[
        { icon: 'fa-robot', color: 'from-ocean-400 to-ocean-600', title: 'IA Personalizada', desc: 'Aprende com suas preferências e cria roteiros cada vez mais precisos e personalizados para você' },
        { icon: 'fa-wallet', color: 'from-turq-400 to-turq-600', title: 'Controle de Orçamento', desc: 'Acompanhe gastos em tempo real, compare com o estimado e receba alertas de economia' },
        { icon: 'fa-map-signs', color: 'from-blue-400 to-blue-600', title: 'Roteiro Dia a Dia', desc: 'Itinerários detalhados com horários, locais, transportes e atividades para cada momento' },
        { icon: 'fa-star', color: 'from-amber-400 to-orange-500', title: 'Recomendações Locais', desc: 'Restaurantes escondidos, experiências autênticas e dicas exclusivas de cada destino' },
        { icon: 'fa-bell', color: 'from-purple-400 to-purple-600', title: 'Alertas em Tempo Real', desc: 'Notificações de promoções, eventos locais e variações de preços durante sua viagem' },
        { icon: 'fa-users', color: 'from-pink-400 to-rose-500', title: 'Modo Colaborativo', desc: 'Planeje e compartilhe roteiros com amigos e família em tempo real de forma simples' },
      ].map(b => `
      <div class="fade-in card-glow bg-white rounded-2xl p-6 border border-gray-100">
        <div class="w-12 h-12 rounded-xl bg-gradient-to-br ${b.color} flex items-center justify-center mb-4 shadow-md">
          <i class="fas ${b.icon} text-white"></i>
        </div>
        <h3 class="font-bold text-gray-800 mb-2">${b.title}</h3>
        <p class="text-gray-500 text-sm leading-relaxed">${b.desc}</p>
      </div>
      `).join('')}
    </div>
  </div>
</section>

<!-- COMPARAÇÃO -->
<section class="py-24 bg-white">
  <div class="max-w-5xl mx-auto px-4 sm:px-6">
    <div class="text-center mb-16 fade-in">
      <span class="text-ocean-500 font-semibold text-sm uppercase tracking-wider">Comparação</span>
      <h2 class="text-4xl font-bold text-gray-900 mt-2 mb-4">GoViajante vs. Agência Tradicional</h2>
    </div>
    
    <div class="grid md:grid-cols-2 gap-8">
      <!-- Tradicional -->
      <div class="bg-gray-50 rounded-3xl p-8 border border-gray-200">
        <div class="flex items-center gap-3 mb-6">
          <div class="w-10 h-10 bg-gray-200 rounded-xl flex items-center justify-center">
            <i class="fas fa-building text-gray-500"></i>
          </div>
          <h3 class="font-bold text-gray-600 text-lg">Agência Tradicional</h3>
        </div>
        <ul class="space-y-3">
          ${['Horas de pesquisa manual', 'Limitado a destinos populares', 'Sem personalização real', 'Atendimento em horário comercial', 'Orçamento impreciso', 'Sem controle durante a viagem', 'Alto custo de consultoria'].map(item => `
          <li class="flex items-center gap-3 text-gray-500">
            <i class="fas fa-times w-5 text-red-300"></i>
            <span class="text-sm">${item}</span>
          </li>`).join('')}
        </ul>
      </div>
      
      <!-- GoViajante -->
      <div class="bg-gradient-to-br from-ocean-50 to-turq-50 rounded-3xl p-8 border border-ocean-200">
        <div class="flex items-center gap-3 mb-6">
          <div class="w-10 h-10 gradient-bg rounded-xl flex items-center justify-center shadow-md">
            <i class="fas fa-robot text-white"></i>
          </div>
          <h3 class="font-bold text-ocean-700 text-lg">GoViajante IA</h3>
        </div>
        <ul class="space-y-3">
          ${['Roteiro em menos de 2 minutos', '180+ destinos nacionais e internacionais', 'Personalizado ao seu perfil', 'Disponível 24h por dia, 7 dias', 'Orçamento preciso e atualizado', 'Acompanhamento em tempo real', 'Gratuito para começar'].map(item => `
          <li class="flex items-center gap-3">
            <i class="fas fa-check w-5 check-icon"></i>
            <span class="text-sm text-gray-700">${item}</span>
          </li>`).join('')}
        </ul>
      </div>
    </div>
  </div>
</section>

<!-- EXEMPLOS DE ROTEIROS -->
<section class="py-24 bg-gradient-to-b from-ocean-50/30 to-white">
  <div class="max-w-7xl mx-auto px-4 sm:px-6">
    <div class="text-center mb-16 fade-in">
      <span class="text-ocean-500 font-semibold text-sm uppercase tracking-wider">Exemplos reais</span>
      <h2 class="text-4xl font-bold text-gray-900 mt-2 mb-4">Roteiros gerados pela IA</h2>
      <p class="text-gray-500 text-lg">Veja como nossa IA cria experiências únicas e memoráveis</p>
    </div>
    
    <div class="grid md:grid-cols-3 gap-6">
      ${[
        { img: 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?w=600&q=80', dest: 'Maldivas', days: 7, budget: 'R$ 12.000', type: 'Lua de mel', tags: ['Mergulho', 'Spa', 'Resorts'] },
        { img: 'https://images.unsplash.com/photo-1483729558449-99ef09a8c325?w=600&q=80', dest: 'Buenos Aires', days: 5, budget: 'R$ 4.500', type: 'Cultural', tags: ['Tango', 'Gastronomia', 'Arte'] },
        { img: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=600&q=80', dest: 'Toscana, Itália', days: 10, budget: 'R$ 18.000', type: 'Gastronômico', tags: ['Vinhos', 'Culinária', 'História'] },
      ].map(r => `
      <div class="card-glow bg-white rounded-3xl overflow-hidden border border-gray-100 fade-in">
        <div class="relative h-48 overflow-hidden">
          <img src="${r.img}" alt="${r.dest}" class="w-full h-full object-cover transition-transform duration-700 hover:scale-105">
          <div class="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
          <div class="absolute bottom-4 left-4 text-white">
            <h3 class="font-bold text-xl">${r.dest}</h3>
            <p class="text-sm text-white/80">${r.days} dias • ${r.type}</p>
          </div>
        </div>
        <div class="p-5">
          <div class="flex items-center justify-between mb-4">
            <span class="text-lg font-bold text-ocean-600">${r.budget}</span>
            <span class="text-xs text-gray-400 bg-gray-100 px-3 py-1 rounded-full">Estimado pela IA</span>
          </div>
          <div class="flex flex-wrap gap-2">
            ${r.tags.map(t => `<span class="text-xs bg-ocean-50 text-ocean-600 px-3 py-1 rounded-full font-medium">${t}</span>`).join('')}
          </div>
        </div>
      </div>
      `).join('')}
    </div>
  </div>
</section>

<!-- PLANOS -->
<section id="planos" class="py-24 bg-white">
  <div class="max-w-5xl mx-auto px-4 sm:px-6">
    <div class="text-center mb-16 fade-in">
      <span class="text-ocean-500 font-semibold text-sm uppercase tracking-wider">Planos e preços</span>
      <h2 class="text-4xl font-bold text-gray-900 mt-2 mb-4">Escolha seu plano</h2>
      <p class="text-gray-500 text-lg">Comece grátis e faça upgrade quando quiser</p>
      
      <!-- Toggle mensal/anual -->
      <div class="flex items-center justify-center gap-4 mt-6">
        <span class="text-sm font-medium text-gray-600">Mensal</span>
        <button onclick="toggleBilling()" id="billingToggle" class="relative w-14 h-7 bg-ocean-500 rounded-full transition-colors">
          <div id="billingDot" class="absolute top-1 right-1 w-5 h-5 bg-white rounded-full shadow transition-transform"></div>
        </button>
        <span class="text-sm font-medium text-gray-600">Anual <span class="bg-emerald-100 text-emerald-600 text-xs font-bold px-2 py-0.5 rounded-full ml-1">-30%</span></span>
      </div>
    </div>
    
    <div class="grid md:grid-cols-2 gap-8">
      <!-- Plano Gratuito -->
      <div class="bg-white rounded-3xl p-8 border-2 border-gray-200 fade-in">
        <div class="mb-6">
          <h3 class="text-2xl font-bold text-gray-800 mb-2">Gratuito</h3>
          <p class="text-gray-500 text-sm">Para quem está começando</p>
          <div class="mt-4">
            <span class="text-5xl font-black text-gray-800">R$0</span>
            <span class="text-gray-400 ml-2">/ sempre</span>
          </div>
        </div>
        <ul class="space-y-3 mb-8">
          ${[
            ['check', 'Até 2 planejamentos/mês'],
            ['check', 'Máximo de 3 dias por roteiro'],
            ['check', 'Sugestão de 2 destinos'],
            ['check', 'Roteiro básico'],
            ['times', 'Exportação em PDF'],
            ['times', 'Controle financeiro detalhado'],
            ['times', 'Eventos e promoções locais'],
            ['times', 'Alertas de preços'],
            ['times', 'IA Concierge durante viagem'],
          ].map(([t, l]) => `
          <li class="flex items-center gap-3 text-sm ${t === 'check' ? 'text-gray-700' : 'text-gray-400'}">
            <i class="fas fa-${t === 'check' ? 'check text-turq-500' : 'times text-gray-300'} w-4"></i>
            ${l}
          </li>`).join('')}
        </ul>
        <a href="/register" class="block w-full py-3.5 text-center bg-gray-100 text-gray-700 font-bold rounded-2xl hover:bg-gray-200 transition-colors">
          Começar Grátis
        </a>
      </div>
      
      <!-- Plano Premium -->
      <div class="price-popular rounded-3xl p-8 text-white relative overflow-hidden fade-in">
        <div class="absolute top-4 right-4 bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold border border-white/30">
          ⭐ Mais Popular
        </div>
        <div class="mb-6">
          <h3 class="text-2xl font-bold mb-2">Premium</h3>
          <p class="text-white/70 text-sm">Para o viajante apaixonado</p>
          <div class="mt-4">
            <span class="text-5xl font-black" id="priceDisplay">R$39</span>
            <span class="text-white/70 ml-2" id="billingLabel">/ mês</span>
          </div>
          <p class="text-white/60 text-xs mt-1" id="annualNote">ou R$329/ano (economize R$139)</p>
        </div>
        <ul class="space-y-3 mb-8">
          ${[
            'Planejamentos ilimitados',
            'Roteiros sem limite de dias',
            'Destinos ilimitados',
            'Exportação em PDF elegante',
            'Controle de gastos detalhado',
            'Eventos e promoções locais',
            'Alertas de variação de preços',
            'Histórico completo de viagens',
            'Dashboard financeiro',
            'Modo colaborativo',
            'IA Concierge 24/7',
          ].map(l => `
          <li class="flex items-center gap-3 text-sm">
            <i class="fas fa-check w-4 text-turq-300"></i>
            ${l}
          </li>`).join('')}
        </ul>
        <a href="/register?plan=premium" class="block w-full py-3.5 text-center bg-white text-ocean-600 font-bold rounded-2xl hover:bg-ocean-50 transition-colors shadow-lg">
          Assinar Premium
        </a>
      </div>
    </div>
  </div>
</section>

<!-- DEPOIMENTOS -->
<section id="depoimentos" class="py-24 bg-gradient-to-b from-ocean-50/30 to-white">
  <div class="max-w-7xl mx-auto px-4 sm:px-6">
    <div class="text-center mb-16 fade-in">
      <span class="text-ocean-500 font-semibold text-sm uppercase tracking-wider">Depoimentos</span>
      <h2 class="text-4xl font-bold text-gray-900 mt-2 mb-4">O que nossos viajantes dizem</h2>
    </div>
    
    <div class="grid md:grid-cols-3 gap-6">
      ${[
        { name: 'Ana Beatriz Santos', role: 'Designer, São Paulo', text: 'O GoViajante transformou completamente como eu planejo viagens. Em minutos tive um roteiro completo para Portugal com tudo organizado. Incrível!', stars: 5, avatar: 'AB', trip: 'Lisboa & Porto — 10 dias' },
        { name: 'Carlos Eduardo Lima', role: 'Engenheiro, Rio de Janeiro', text: 'Fui ceticismo total no começo, mas a IA realmente entende o que você quer. Minha viagem para o Japão foi perfeita graças ao GoViajante Premium.', stars: 5, avatar: 'CE', trip: 'Japão — 14 dias' },
        { name: 'Mariana Oliveira', role: 'Professora, BH', text: 'Com orçamento limitado, a IA conseguiu criar uma viagem incrível para Arraial do Cabo. O controle de gastos me ajudou demais a não estourar o budget!', stars: 5, avatar: 'MO', trip: 'Arraial do Cabo — 5 dias' },
        { name: 'Rafael Mendes', role: 'Médico, Brasília', text: 'Uso o GoViajante para planejar viagens em família. A função colaborativa é fantástica, toda a família participa do planejamento em tempo real.', stars: 5, avatar: 'RM', trip: 'Europa — 20 dias' },
        { name: 'Juliana Costa', role: 'Advogada, Recife', text: 'As sugestões de eventos locais são o diferencial! Participei de um festival incrível em Madri que jamais teria descoberto por conta própria.', stars: 5, avatar: 'JC', trip: 'Espanha — 8 dias' },
        { name: 'Pedro Alves', role: 'Fotógrafo, Curitiba', text: 'Economizei 40% comparado à última vez que usei agência. O roteiro foi mais completo e personalizado. Valeu muito o investimento no Premium!', stars: 5, avatar: 'PA', trip: 'Islândia — 9 dias' },
      ].map(d => `
      <div class="card-glow bg-white rounded-2xl p-6 border border-gray-100 fade-in">
        <div class="flex items-center gap-1 mb-4 star-rating">
          ${'★'.repeat(d.stars)}
        </div>
        <p class="text-gray-600 text-sm leading-relaxed mb-5">"${d.text}"</p>
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 gradient-bg rounded-full flex items-center justify-center text-white font-bold text-sm shadow-md">${d.avatar}</div>
          <div>
            <p class="font-semibold text-gray-800 text-sm">${d.name}</p>
            <p class="text-gray-400 text-xs">${d.role}</p>
          </div>
        </div>
        <div class="mt-3 pt-3 border-t border-gray-100">
          <span class="text-xs text-ocean-500 font-medium"><i class="fas fa-map-marker-alt mr-1"></i>${d.trip}</span>
        </div>
      </div>
      `).join('')}
    </div>
  </div>
</section>

<!-- CTA FINAL -->
<section class="py-24 gradient-bg relative overflow-hidden">
  <div class="absolute inset-0 opacity-10">
    <div class="absolute top-10 left-10 w-40 h-40 bg-white rounded-full blur-3xl"></div>
    <div class="absolute bottom-10 right-10 w-60 h-60 bg-white rounded-full blur-3xl"></div>
  </div>
  <div class="max-w-4xl mx-auto px-4 sm:px-6 text-center relative">
    <div class="text-6xl mb-6 floating">✈️</div>
    <h2 class="text-4xl sm:text-5xl font-bold text-white mb-6">Pronto para a viagem dos seus sonhos?</h2>
    <p class="text-xl text-white/80 mb-10 max-w-2xl mx-auto">Junte-se a mais de 50.000 viajantes que já descobriram como planejar melhor com inteligência artificial</p>
    <div class="flex flex-col sm:flex-row gap-4 justify-center">
      <a href="/register" class="px-10 py-4 bg-white text-ocean-600 font-bold rounded-2xl hover:bg-ocean-50 transition-all shadow-xl text-lg pulse-ring">
        <i class="fas fa-magic mr-2"></i>Começar Gratuitamente
      </a>
      <a href="/register?plan=premium" class="px-10 py-4 bg-white/15 text-white font-bold rounded-2xl hover:bg-white/25 transition-all border border-white/30 text-lg backdrop-blur-sm">
        <i class="fas fa-crown mr-2"></i>Assinar Premium
      </a>
    </div>
    <p class="text-white/60 text-sm mt-6">Sem cartão de crédito • Cancele quando quiser</p>
  </div>
</section>

<!-- FOOTER -->
<footer class="bg-gray-900 text-white py-16">
  <div class="max-w-7xl mx-auto px-4 sm:px-6">
    <div class="grid md:grid-cols-4 gap-10 mb-10">
      <div>
        <div class="flex items-center gap-2 mb-4">
          <div class="w-9 h-9 gradient-bg rounded-xl flex items-center justify-center">
            <i class="fas fa-paper-plane text-white text-sm"></i>
          </div>
          <span class="font-bold text-xl">GoViajante</span>
        </div>
        <p class="text-gray-400 text-sm leading-relaxed mb-4">Seu agente de viagens com IA. Planeje destinos incríveis com tecnologia de ponta.</p>
        <div class="flex gap-3">
          ${['instagram', 'twitter', 'facebook', 'youtube'].map(s => `
          <a href="#" class="w-9 h-9 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-ocean-500 transition-colors">
            <i class="fab fa-${s} text-sm"></i>
          </a>`).join('')}
        </div>
      </div>
      <div>
        <h4 class="font-bold mb-4 text-white">Produto</h4>
        <ul class="space-y-2 text-gray-400 text-sm">
          ${['Como funciona', 'Planos', 'Blog de Viagens', 'Destinos em Alta'].map(l => `<li><a href="#" class="hover:text-ocean-400 transition-colors">${l}</a></li>`).join('')}
        </ul>
      </div>
      <div>
        <h4 class="font-bold mb-4 text-white">Empresa</h4>
        <ul class="space-y-2 text-gray-400 text-sm">
          ${['Sobre Nós', 'Carreiras', 'Imprensa', 'Parceiros'].map(l => `<li><a href="#" class="hover:text-ocean-400 transition-colors">${l}</a></li>`).join('')}
        </ul>
      </div>
      <div>
        <h4 class="font-bold mb-4 text-white">Suporte</h4>
        <ul class="space-y-2 text-gray-400 text-sm">
          ${['Central de Ajuda', 'Contato', 'Privacidade', 'Termos de Uso'].map(l => `<li><a href="#" class="hover:text-ocean-400 transition-colors">${l}</a></li>`).join('')}
        </ul>
      </div>
    </div>
    <div class="pt-8 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4">
      <p class="text-gray-500 text-sm">© 2026 GoViajante. Todos os direitos reservados.</p>
      <p class="text-gray-500 text-sm flex items-center gap-1.5">
        Feito com <i class="fas fa-heart text-red-400 text-xs"></i> e IA no Brasil 🇧🇷
      </p>
    </div>
  </div>
</footer>

<script>
  // Navbar scroll effect
  window.addEventListener('scroll', () => {
    const nav = document.getElementById('navbar');
    if (window.scrollY > 50) {
      nav.classList.add('scrolled', 'bg-white');
      nav.querySelectorAll('a:not(.gradient-bg)').forEach(a => { a.style.color = '#374151'; });
      nav.querySelector('.font-bold.text-xl').style.color = '#1f2937';
    } else {
      nav.classList.remove('scrolled', 'bg-white');
      nav.querySelectorAll('a:not(.gradient-bg)').forEach(a => { a.style.color = ''; });
      nav.querySelector('.font-bold.text-xl').style.color = '';
    }
  });

  // Fade in on scroll
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.1 });
  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

  // Billing toggle
  let isAnnual = true;
  function toggleBilling() {
    isAnnual = !isAnnual;
    const dot = document.getElementById('billingDot');
    const toggle = document.getElementById('billingToggle');
    const price = document.getElementById('priceDisplay');
    const label = document.getElementById('billingLabel');
    const note = document.getElementById('annualNote');
    
    if (isAnnual) {
      dot.style.transform = 'translateX(0)';
      toggle.style.background = '#0ea0e9';
      price.textContent = 'R$27';
      label.textContent = '/ mês';
      note.textContent = 'Cobrado anualmente R$329 (economize R$139)';
    } else {
      dot.style.transform = 'translateX(-28px)';
      toggle.style.background = '#94a3b8';
      price.textContent = 'R$39';
      label.textContent = '/ mês';
      note.textContent = 'ou R$329/ano (economize R$139)';
    }
  }

  // AI Demo
  const responses = [
    'Ótimo! Com R$5.000 por 7 dias saindo de São Paulo, vou sugerir 3 destinos incríveis...',
    'Analisando preços de voos, hotéis e passeios para você...',
    '✈️ Encontrei as melhores opções! Veja minha sugestão:',
  ];
  let responseIdx = 0;

  function sendDemoMessage() {
    const input = document.getElementById('demoInput');
    const aiResponse = document.getElementById('aiResponse');
    const aiText = document.getElementById('aiText');
    const suggestions = document.getElementById('destSuggestions');
    
    if (!input.value.trim()) return;
    
    input.value = '';
    aiResponse.style.display = 'block';
    
    const msg = responses[responseIdx % responses.length];
    responseIdx++;
    
    aiText.textContent = '';
    let i = 0;
    const interval = setInterval(() => {
      aiText.textContent += msg[i];
      i++;
      if (i >= msg.length) {
        clearInterval(interval);
        if (responseIdx >= 3) suggestions.classList.remove('hidden');
      }
    }, 30);
  }

  document.getElementById('demoInput').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') sendDemoMessage();
  });

  // Trigger initial AI message
  setTimeout(() => {
    const aiResponse = document.getElementById('aiResponse');
    const aiText = document.getElementById('aiText');
    aiResponse.style.display = 'block';
    const msg = '🤖 Olá! Sou a IA GoViajante. Vou criar o roteiro perfeito para você! Qual destino você sonha em conhecer?';
    let i = 0;
    const interval = setInterval(() => {
      aiText.textContent += msg[i];
      i++;
      if (i >= msg.length) clearInterval(interval);
    }, 25);
  }, 1500);
</script>
</body>
</html>`;
  return c.html(html);
};
