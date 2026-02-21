import { Context } from 'hono'
import { dashboardLayout } from '../lib/layout'

export const newTripPage = (c: Context) => {
  const presetDest = c.req.query('dest') || '';
  
  const content = `
  <script>(function(){const u=localStorage.getItem('goviajante_user');if(!u)window.location.href='/login';})()</script>
  
  <div class="max-w-4xl mx-auto">
    <!-- Progress indicator -->
    <div class="mb-8">
      <div class="flex items-center gap-2 mb-4">
        <a href="/dashboard" class="text-gray-400 hover:text-gray-600 text-sm flex items-center gap-1">
          <i class="fas fa-arrow-left text-xs"></i> Dashboard
        </a>
        <i class="fas fa-chevron-right text-gray-300 text-xs"></i>
        <span class="text-gray-600 text-sm font-medium">Nova Viagem</span>
      </div>
      <div class="flex items-center gap-3" id="progressSteps">
        ${['Preferências', 'Destinos', 'Roteiro', 'Confirmar'].map((s, i) => `
        <div class="flex items-center ${i < 3 ? 'flex-1' : ''}">
          <div class="flex items-center gap-2">
            <div class="step-circle w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${i === 0 ? 'bg-gradient-to-r from-ocean-500 to-turq-500 text-white' : 'bg-gray-100 text-gray-400'}" data-step="${i+1}">
              ${i+1}
            </div>
            <span class="hidden sm:block text-xs font-medium ${i === 0 ? 'text-ocean-600' : 'text-gray-400'}" data-step-label="${i+1}">${s}</span>
          </div>
          ${i < 3 ? `<div class="flex-1 h-0.5 mx-2 bg-gray-200 rounded-full step-line" data-line="${i+1}"></div>` : ''}
        </div>`).join('')}
      </div>
    </div>

    <!-- STEP 1: Preferências -->
    <div id="step1" class="step-content">
      <div class="bg-white rounded-3xl p-6 lg:p-8 border border-gray-100 shadow-sm mb-4">
        <div class="flex items-center gap-3 mb-6">
          <div class="w-12 h-12 rounded-2xl bg-gradient-to-br from-ocean-400 to-ocean-600 flex items-center justify-center shadow-md">
            <i class="fas fa-robot text-white text-xl"></i>
          </div>
          <div>
            <h2 class="text-xl font-bold text-gray-900">Assistente GoViajante IA</h2>
            <p class="text-sm text-gray-500">Vou criar o roteiro perfeito para você!</p>
          </div>
          <div class="ml-auto flex items-center gap-1.5">
            <div class="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
            <span class="text-xs text-gray-500">Online</span>
          </div>
        </div>

        <div class="space-y-6">
          <div class="grid sm:grid-cols-2 gap-5">
            <div>
              <label class="block text-sm font-semibold text-gray-700 mb-2">
                <i class="fas fa-wallet text-ocean-400 mr-1.5"></i>Orçamento total
              </label>
              <div class="relative">
                <span class="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-semibold text-sm">R$</span>
                <input type="number" id="budget" placeholder="5.000" min="500"
                  class="w-full border-2 border-gray-200 rounded-xl pl-10 pr-4 py-3 text-gray-800 focus:border-ocean-400 focus:ring-2 focus:ring-ocean-100 outline-none transition-all text-sm">
              </div>
            </div>
            
            <div>
              <label class="block text-sm font-semibold text-gray-700 mb-2">
                <i class="fas fa-map-marker-alt text-ocean-400 mr-1.5"></i>Cidade de origem
              </label>
              <input type="text" id="origin" placeholder="Ex: São Paulo, SP"
                class="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-gray-800 focus:border-ocean-400 focus:ring-2 focus:ring-ocean-100 outline-none transition-all text-sm">
            </div>
          </div>

          <div class="grid sm:grid-cols-2 gap-5">
            <div>
              <label class="block text-sm font-semibold text-gray-700 mb-2">
                <i class="fas fa-calendar-alt text-ocean-400 mr-1.5"></i>Data de saída
              </label>
              <input type="date" id="startDate"
                class="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-gray-800 focus:border-ocean-400 focus:ring-2 focus:ring-ocean-100 outline-none transition-all text-sm">
            </div>
            
            <div>
              <label class="block text-sm font-semibold text-gray-700 mb-2">
                <i class="fas fa-clock text-ocean-400 mr-1.5"></i>Duração
              </label>
              <select id="duration" class="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-gray-800 focus:border-ocean-400 focus:ring-2 focus:ring-ocean-100 outline-none transition-all text-sm">
                <option value="3">3 dias (Grátis)</option>
                <option value="5">5 dias</option>
                <option value="7" selected>7 dias</option>
                <option value="10">10 dias</option>
                <option value="14">14 dias</option>
                <option value="21">21 dias</option>
                <option value="30">30 dias</option>
              </select>
            </div>
          </div>

          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-3">
              <i class="fas fa-globe text-ocean-400 mr-1.5"></i>Destino
            </label>
            <div class="grid grid-cols-2 gap-3">
              <button onclick="selectDestType('nacional')" id="destNacional" class="dest-type-btn flex items-center gap-3 p-4 border-2 border-ocean-400 bg-ocean-50 rounded-xl transition-all">
                <span class="text-2xl">🇧🇷</span>
                <div class="text-left">
                  <p class="font-semibold text-sm text-gray-800">Nacional</p>
                  <p class="text-xs text-gray-500">Brasil</p>
                </div>
              </button>
              <button onclick="selectDestType('internacional')" id="destInternacional" class="dest-type-btn flex items-center gap-3 p-4 border-2 border-gray-200 bg-white rounded-xl transition-all hover:border-ocean-300">
                <span class="text-2xl">🌍</span>
                <div class="text-left">
                  <p class="font-semibold text-sm text-gray-800">Internacional</p>
                  <p class="text-xs text-gray-500">Mundo todo</p>
                </div>
              </button>
            </div>
          </div>

          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-3">
              <i class="fas fa-heart text-ocean-400 mr-1.5"></i>Tipo de viagem
            </label>
            <div class="grid grid-cols-3 sm:grid-cols-4 gap-3">
              ${[
                { id: 'praia', emoji: '🏖️', label: 'Praia' },
                { id: 'aventura', emoji: '🏔️', label: 'Aventura' },
                { id: 'cultural', emoji: '🏛️', label: 'Cultural' },
                { id: 'gastronomia', emoji: '🍽️', label: 'Gastronomia' },
                { id: 'romantica', emoji: '💑', label: 'Romântica' },
                { id: 'familia', emoji: '👨‍👩‍👧', label: 'Família' },
                { id: 'negocios', emoji: '💼', label: 'Negócios' },
                { id: 'mochileiro', emoji: '🎒', label: 'Mochileiro' },
              ].map(t => `
              <button onclick="selectType('${t.id}')" id="type_${t.id}" class="trip-type-btn flex flex-col items-center gap-1.5 p-3 border-2 border-gray-200 rounded-xl hover:border-ocean-300 transition-all">
                <span class="text-2xl">${t.emoji}</span>
                <span class="text-xs font-medium text-gray-600">${t.label}</span>
              </button>`).join('')}
            </div>
          </div>

          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-3">
              <i class="fas fa-cloud-sun text-ocean-400 mr-1.5"></i>Clima preferido
            </label>
            <div class="grid grid-cols-3 gap-3">
              ${[
                { id: 'quente', emoji: '☀️', label: 'Quente e ensolarado' },
                { id: 'ameno', emoji: '🌤️', label: 'Clima ameno' },
                { id: 'frio', emoji: '❄️', label: 'Frio e neve' },
              ].map(c => `
              <button onclick="selectClimate('${c.id}')" id="climate_${c.id}" class="climate-btn flex flex-col items-center gap-2 p-3 border-2 border-gray-200 rounded-xl hover:border-ocean-300 transition-all">
                <span class="text-2xl">${c.emoji}</span>
                <span class="text-xs font-medium text-gray-600 text-center">${c.label}</span>
              </button>`).join('')}
            </div>
          </div>

          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-2">
              <i class="fas fa-star text-ocean-400 mr-1.5"></i>Interesses especiais (opcional)
            </label>
            <textarea id="interests" rows="2" placeholder="Ex: Fotografia, história medieval, praias desertas, vinhos locais..."
              class="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-gray-800 focus:border-ocean-400 focus:ring-2 focus:ring-ocean-100 outline-none transition-all text-sm resize-none"></textarea>
          </div>
        </div>
      </div>
      
      <div class="flex justify-end">
        <button onclick="goToStep2()" class="px-8 py-3.5 bg-gradient-to-r from-ocean-500 to-turq-500 text-white font-bold rounded-2xl hover:opacity-90 transition-opacity shadow-lg flex items-center gap-2">
          <i class="fas fa-magic"></i> Gerar Destinos com IA
        </button>
      </div>
    </div>

    <!-- STEP 2: Destinos sugeridos pela IA -->
    <div id="step2" class="step-content hidden">
      <div class="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden mb-4">
        <!-- AI Generating -->
        <div id="aiGenerating" class="p-8 text-center">
          <div class="w-20 h-20 rounded-full bg-gradient-to-br from-ocean-400 to-turq-400 flex items-center justify-center mx-auto mb-5 animate-pulse shadow-xl">
            <i class="fas fa-robot text-white text-3xl"></i>
          </div>
          <h3 class="text-xl font-bold text-gray-800 mb-2">IA analisando...</h3>
          <p class="text-gray-500 mb-6">Analisando preços, clima, avaliações e seu perfil</p>
          <div class="max-w-md mx-auto space-y-2" id="aiSteps">
            <div class="ai-progress-item flex items-center gap-3 p-3 bg-ocean-50 rounded-xl text-sm text-ocean-700">
              <i class="fas fa-circle-notch fa-spin text-ocean-500"></i>
              Analisando seu orçamento e datas...
            </div>
          </div>
        </div>
        
        <!-- AI Results -->
        <div id="aiResults" class="hidden">
          <div class="p-6 border-b border-gray-50">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-ocean-400 to-turq-500 flex items-center justify-center shadow-md">
                <i class="fas fa-check text-white"></i>
              </div>
              <div>
                <h3 class="font-bold text-gray-800">3 destinos perfeitos para você</h3>
                <p class="text-sm text-gray-500">Baseado no seu perfil e orçamento</p>
              </div>
            </div>
          </div>
          <div id="destinationCards" class="p-6 space-y-4"></div>
        </div>
      </div>
      
      <div class="flex justify-between">
        <button onclick="goToStep(1)" class="px-6 py-3 border-2 border-gray-200 text-gray-600 font-semibold rounded-2xl hover:bg-gray-50 transition-all">
          <i class="fas fa-arrow-left mr-2"></i> Voltar
        </button>
        <button onclick="goToStep3()" id="step2Next" disabled class="px-8 py-3.5 bg-gradient-to-r from-ocean-500 to-turq-500 text-white font-bold rounded-2xl hover:opacity-90 transition-all shadow-lg disabled:opacity-50 flex items-center gap-2">
          Ver Roteiro Completo <i class="fas fa-arrow-right"></i>
        </button>
      </div>
    </div>

    <!-- STEP 3: Roteiro gerado -->
    <div id="step3" class="step-content hidden">
      <div class="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden mb-4">
        <div class="p-6 border-b border-gray-50">
          <div class="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h3 class="font-bold text-gray-800 text-lg" id="itineraryTitle">Seu roteiro personalizado</h3>
              <p class="text-sm text-gray-500" id="itinerarySummary">Gerado pela IA GoViajante</p>
            </div>
            <div class="flex gap-2">
              <button id="pdfBtn" onclick="exportPDF()" class="flex items-center gap-2 px-4 py-2 border-2 border-gray-200 text-gray-600 rounded-xl text-sm font-medium hover:bg-gray-50 transition-all">
                <i class="fas fa-file-pdf text-red-500"></i> PDF
              </button>
              <button onclick="shareTrip()" class="flex items-center gap-2 px-4 py-2 border-2 border-gray-200 text-gray-600 rounded-xl text-sm font-medium hover:bg-gray-50 transition-all">
                <i class="fas fa-share-alt text-ocean-500"></i> Compartilhar
              </button>
            </div>
          </div>
        </div>
        
        <!-- Budget Overview -->
        <div class="p-6 bg-gradient-to-r from-ocean-50 to-turq-50 border-b border-gray-100">
          <div class="grid grid-cols-3 gap-4">
            <div class="text-center">
              <p class="text-xs text-gray-500 mb-1">Orçamento total</p>
              <p class="text-lg font-bold text-gray-800" id="totalBudget">R$0</p>
            </div>
            <div class="text-center border-x border-gray-200">
              <p class="text-xs text-gray-500 mb-1">Estimativa IA</p>
              <p class="text-lg font-bold text-ocean-600" id="aiEstimate">R$0</p>
            </div>
            <div class="text-center">
              <p class="text-xs text-gray-500 mb-1">Economia estimada</p>
              <p class="text-lg font-bold text-emerald-600" id="savings">R$0</p>
            </div>
          </div>
        </div>
        
        <!-- Itinerary -->
        <div id="itineraryContent" class="p-6 space-y-4"></div>
      </div>
      
      <div class="flex justify-between">
        <button onclick="goToStep(2)" class="px-6 py-3 border-2 border-gray-200 text-gray-600 font-semibold rounded-2xl hover:bg-gray-50 transition-all">
          <i class="fas fa-arrow-left mr-2"></i> Voltar
        </button>
        <button onclick="saveTrip()" class="px-8 py-3.5 bg-gradient-to-r from-ocean-500 to-turq-500 text-white font-bold rounded-2xl hover:opacity-90 transition-all shadow-lg flex items-center gap-2">
          <i class="fas fa-bookmark"></i> Salvar Viagem
        </button>
      </div>
    </div>

    <!-- STEP 4: Confirmação -->
    <div id="step4" class="step-content hidden">
      <div class="bg-white rounded-3xl border border-gray-100 shadow-sm p-8 text-center">
        <div class="text-7xl mb-4 animate-bounce">🎉</div>
        <h2 class="text-3xl font-bold text-gray-900 mb-3">Viagem salva com sucesso!</h2>
        <p class="text-gray-500 mb-8 max-w-md mx-auto">Seu roteiro está pronto. Acompanhe todos os detalhes no seu dashboard.</p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="/dashboard/viagens" class="px-8 py-3.5 bg-gradient-to-r from-ocean-500 to-turq-500 text-white font-bold rounded-2xl hover:opacity-90 transition-all shadow-lg">
            <i class="fas fa-suitcase-rolling mr-2"></i> Ver Minhas Viagens
          </a>
          <a href="/dashboard/nova-viagem" class="px-8 py-3.5 border-2 border-gray-200 text-gray-600 font-semibold rounded-2xl hover:bg-gray-50 transition-all">
            <i class="fas fa-plus mr-2"></i> Nova Viagem
          </a>
        </div>
      </div>
    </div>
  </div>

  <script>
    let selectedDestType = 'nacional';
    let selectedType = '';
    let selectedClimate = '';
    let selectedDestination = null;
    let currentStep = 1;
    const presetDest = '${presetDest}';
    
    // Prefill destination
    if (presetDest) {
      document.getElementById('origin') && (document.getElementById('origin').placeholder = 'Ex: São Paulo, SP');
    }
    
    function selectDestType(type) {
      selectedDestType = type;
      ['nacional','internacional'].forEach(t => {
        const btn = document.getElementById('dest' + t.charAt(0).toUpperCase() + t.slice(1));
        if (t === type) {
          btn.className = 'dest-type-btn flex items-center gap-3 p-4 border-2 border-ocean-400 bg-ocean-50 rounded-xl transition-all';
        } else {
          btn.className = 'dest-type-btn flex items-center gap-3 p-4 border-2 border-gray-200 bg-white rounded-xl transition-all hover:border-ocean-300';
        }
      });
    }
    
    function selectType(type) {
      selectedType = type;
      document.querySelectorAll('.trip-type-btn').forEach(btn => {
        btn.className = 'trip-type-btn flex flex-col items-center gap-1.5 p-3 border-2 border-gray-200 rounded-xl hover:border-ocean-300 transition-all';
      });
      document.getElementById('type_' + type).className = 'trip-type-btn flex flex-col items-center gap-1.5 p-3 border-2 border-ocean-400 bg-ocean-50 rounded-xl transition-all';
    }
    
    function selectClimate(c) {
      selectedClimate = c;
      document.querySelectorAll('.climate-btn').forEach(btn => {
        btn.className = 'climate-btn flex flex-col items-center gap-2 p-3 border-2 border-gray-200 rounded-xl hover:border-ocean-300 transition-all';
      });
      document.getElementById('climate_' + c).className = 'climate-btn flex flex-col items-center gap-2 p-3 border-2 border-ocean-400 bg-ocean-50 rounded-xl transition-all';
    }
    
    function goToStep(step) {
      currentStep = step;
      document.querySelectorAll('.step-content').forEach((el, i) => {
        el.classList.toggle('hidden', i + 1 !== step);
      });
      document.querySelectorAll('.step-circle').forEach(el => {
        const s = parseInt(el.dataset.step);
        if (s < step) {
          el.className = 'step-circle w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all bg-emerald-500 text-white';
          el.innerHTML = '<i class="fas fa-check text-xs"></i>';
        } else if (s === step) {
          el.className = 'step-circle w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all bg-gradient-to-r from-ocean-500 to-turq-500 text-white';
          el.textContent = s;
        } else {
          el.className = 'step-circle w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all bg-gray-100 text-gray-400';
          el.textContent = s;
        }
      });
      document.querySelectorAll('[data-step-label]').forEach(el => {
        const s = parseInt(el.dataset.stepLabel);
        el.className = 'hidden sm:block text-xs font-medium ' + (s <= step ? 'text-ocean-600' : 'text-gray-400');
      });
    }
    
    const destinations = {
      nacional: [
        { name: 'Maceió, AL', emoji: '🏖️', climate: '☀️ Tropical', best: 'Praias paradisíacas, mar cristalino', highlights: ['Piscinas naturais', 'Mergulho', 'Gastronomia nordestina'], cost_pct: 0.82 },
        { name: 'Florianópolis, SC', emoji: '🌊', climate: '🌤️ Subtropical', best: 'Praias diversas, vida noturna agitada', highlights: ['42 praias', 'Trilhas', 'Gastronomia'], cost_pct: 0.94 },
        { name: 'Chapada Diamantina, BA', emoji: '🏔️', climate: '🌤️ Semiárido', best: 'Natureza exuberante, cachoeiras', highlights: ['Cachoeiras', 'Grutas', 'Trilhas'], cost_pct: 0.78 },
      ],
      internacional: [
        { name: 'Buenos Aires, Argentina', emoji: '🇦🇷', climate: '🌤️ Temperado', best: 'Cultura, gastronomia e tango', highlights: ['Tango', 'Parrillas', 'Arte'], cost_pct: 0.88 },
        { name: 'Lisboa, Portugal', emoji: '🇵🇹', climate: '☀️ Mediterrâneo', best: 'História rica e gastronomia única', highlights: ['História', 'Fado', 'Pastéis'], cost_pct: 1.05 },
        { name: 'Cancún, México', emoji: '🇲🇽', climate: '☀️ Tropical', best: 'Praias paradisíacas e cultura maia', highlights: ['Praias', 'Sítios maias', 'Cenotes'], cost_pct: 0.96 },
      ]
    };
    
    async function goToStep2() {
      const budget = document.getElementById('budget').value;
      const origin = document.getElementById('origin').value;
      if (!budget || !origin) {
        alert('Por favor preencha o orçamento e cidade de origem!');
        return;
      }
      
      goToStep(2);
      
      const userData = JSON.parse(localStorage.getItem('goviajante_user') || '{}');
      const isPremium = userData.plan === 'premium';
      const duration = parseInt(document.getElementById('duration').value);
      
      // Check free plan limits
      if (!isPremium && duration > 3) {
        setTimeout(() => {
          document.getElementById('aiGenerating').innerHTML = \`
            <div class="text-center">
              <div class="text-6xl mb-4">🔒</div>
              <h3 class="text-xl font-bold text-gray-800 mb-2">Recurso Premium</h3>
              <p class="text-gray-500 mb-6">No plano gratuito, roteiros são limitados a 3 dias.</p>
              <a href="/upgrade" class="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-amber-400 to-orange-400 text-white font-bold rounded-2xl hover:opacity-90 transition-opacity shadow-lg">
                <i class="fas fa-crown"></i> Fazer Upgrade
              </a>
              <button onclick="document.getElementById('duration').value='3'; goToStep2();" class="block mt-3 mx-auto text-sm text-ocean-500 hover:text-ocean-600 font-medium">
                Continuar com 3 dias
              </button>
            </div>
          \`;
        }, 500);
        return;
      }
      
      // Simulate AI processing
      const steps = [
        'Analisando seu orçamento e datas...',
        'Verificando preços de passagens aéreas...',
        'Comparando opções de hospedagem...',
        'Analisando avaliações e popularidade...',
        'Calculando estimativas de custo...',
        'Personalizando para seu perfil...',
      ];
      
      const stepsContainer = document.getElementById('aiSteps');
      for (let i = 0; i < steps.length; i++) {
        await new Promise(r => setTimeout(r, 600));
        const item = document.createElement('div');
        item.className = 'ai-progress-item flex items-center gap-3 p-3 bg-ocean-50 rounded-xl text-sm text-ocean-700';
        item.innerHTML = \`<i class="fas fa-circle-notch fa-spin text-ocean-500"></i>\${steps[i]}\`;
        stepsContainer.appendChild(item);
        // Complete previous
        if (i > 0) {
          stepsContainer.children[i-1].innerHTML = \`<i class="fas fa-check text-emerald-500"></i><span class="text-emerald-700">\${steps[i-1]}</span>\`;
          stepsContainer.children[i-1].className = 'flex items-center gap-3 p-3 bg-emerald-50 rounded-xl text-sm text-emerald-700';
        }
      }
      
      await new Promise(r => setTimeout(r, 800));
      
      // Show results
      document.getElementById('aiGenerating').classList.add('hidden');
      document.getElementById('aiResults').classList.remove('hidden');
      
      const dests = destinations[selectedDestType] || destinations.nacional;
      const budgetNum = parseFloat(budget);
      
      const cardsContainer = document.getElementById('destinationCards');
      const maxDests = isPremium ? 3 : 2;
      cardsContainer.innerHTML = dests.slice(0, maxDests).map((d, i) => {
        const estCost = Math.round(budgetNum * d.cost_pct);
        const savings = budgetNum - estCost;
        return \`
        <div onclick="selectDestination(\${i}, this)" class="dest-card border-2 border-gray-200 rounded-2xl p-5 cursor-pointer hover:border-ocean-300 transition-all hover:shadow-md">
          <div class="flex items-start justify-between mb-3">
            <div class="flex items-center gap-3">
              <span class="text-3xl">\${d.emoji}</span>
              <div>
                <h4 class="font-bold text-gray-800">\${d.name}</h4>
                <p class="text-xs text-gray-500">\${d.climate}</p>
              </div>
            </div>
            <div class="text-right">
              <p class="text-lg font-bold text-ocean-600">R$\${estCost.toLocaleString('pt-BR')}</p>
              \${savings > 0 ? \`<p class="text-xs text-emerald-500 font-medium">Economiza R$\${savings.toLocaleString('pt-BR')}</p>\` : ''}
            </div>
          </div>
          <p class="text-sm text-gray-600 mb-3">\${d.best}</p>
          <div class="flex flex-wrap gap-2">
            \${d.highlights.map(h => \`<span class="text-xs bg-ocean-50 text-ocean-600 px-2 py-0.5 rounded-full">\${h}</span>\`).join('')}
          </div>
          \${i === 0 ? '<div class="mt-3 flex items-center gap-1 text-xs text-ocean-500 font-semibold"><i class="fas fa-star text-amber-400"></i> Melhor escolha para seu perfil</div>' : ''}
        </div>
        \`;
      }).join('');
      
      if (!isPremium && dests.length > 2) {
        cardsContainer.innerHTML += \`
        <div class="border-2 border-dashed border-amber-200 rounded-2xl p-5 text-center bg-amber-50">
          <i class="fas fa-lock text-amber-400 text-2xl mb-2"></i>
          <p class="text-sm font-semibold text-amber-700">+1 destino disponível no Premium</p>
          <a href="/upgrade" class="mt-2 inline-block text-xs text-amber-600 hover:text-amber-700 font-bold underline">Fazer upgrade →</a>
        </div>\`;
      }
    }
    
    let selectedDestIndex = 0;
    function selectDestination(idx, el) {
      selectedDestIndex = idx;
      document.querySelectorAll('.dest-card').forEach(c => {
        c.className = c.className.replace('border-ocean-400 bg-ocean-50', 'border-gray-200');
      });
      el.className = el.className.replace('border-gray-200', 'border-ocean-400 bg-ocean-50');
      document.getElementById('step2Next').disabled = false;
    }
    
    async function goToStep3() {
      goToStep(3);
      
      const budget = document.getElementById('budget').value;
      const origin = document.getElementById('origin').value;
      const startDate = document.getElementById('startDate').value;
      const duration = parseInt(document.getElementById('duration').value);
      const dests = destinations[selectedDestType] || destinations.nacional;
      const dest = dests[selectedDestIndex];
      const budgetNum = parseFloat(budget);
      const estCost = Math.round(budgetNum * dest.cost_pct);
      
      document.getElementById('itineraryTitle').textContent = 'Roteiro: ' + dest.name;
      document.getElementById('itinerarySummary').textContent = duration + ' dias • ' + (selectedType || 'Viagem completa') + ' • Saindo de ' + origin;
      document.getElementById('totalBudget').textContent = 'R$' + budgetNum.toLocaleString('pt-BR');
      document.getElementById('aiEstimate').textContent = 'R$' + estCost.toLocaleString('pt-BR');
      document.getElementById('savings').textContent = 'R$' + (budgetNum - estCost).toLocaleString('pt-BR');
      
      const activities = {
        praia: { morning: 'Manhã na praia com snorkeling', afternoon: 'Passeio de barco às piscinas naturais', evening: 'Jantar frutos do mar à beira-mar' },
        aventura: { morning: 'Trilha na floresta nativa', afternoon: 'Rafting no rio', evening: 'Fogueira no acampamento' },
        cultural: { morning: 'Visita a museus históricos', afternoon: 'Tour pelo centro histórico', evening: 'Espetáculo cultural local' },
        gastronomia: { morning: 'Café em padaria tradicional', afternoon: 'Tour gastronômico pelo mercado', evening: 'Jantar no melhor restaurante local' },
        default: { morning: 'Exploração do centro turístico', afternoon: 'Visita aos pontos históricos', evening: 'Jantar em restaurante local' },
      };
      
      const act = activities[selectedType] || activities.default;
      const dailyCost = Math.round(estCost / duration);
      
      let start = startDate ? new Date(startDate + 'T12:00:00') : new Date();
      
      const itinerary = document.getElementById('itineraryContent');
      const userData = JSON.parse(localStorage.getItem('goviajante_user') || '{}');
      const isPremium = userData.plan === 'premium';
      
      itinerary.innerHTML = Array.from({length: duration}, (_, i) => {
        const date = new Date(start);
        date.setDate(start.getDate() + i);
        const dateStr = date.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' });
        
        const morningActs = i === 0 ? 'Check-in no hotel e descanso após viagem' : (i === duration-1 ? 'Últimas compras e souvenirs' : act.morning);
        const aftActs = i === 0 ? 'Passeio de reconhecimento pela cidade' : (i === duration-1 ? 'Check-out e preparativos para volta' : act.afternoon);
        const eveActs = i === 0 ? 'Jantar de boas-vindas no destino' : (i === duration-1 ? 'Embarque de volta para ' + origin : act.evening);
        
        return \`
        <div class="border border-gray-100 rounded-2xl overflow-hidden">
          <div class="flex items-center gap-3 p-4 bg-gradient-to-r from-ocean-50 to-turq-50 border-b border-gray-100">
            <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-ocean-500 to-turq-500 flex items-center justify-center text-white font-bold text-sm shadow-sm">
              \${i+1}
            </div>
            <div class="flex-1">
              <p class="font-bold text-gray-800 text-sm capitalize">\${dateStr}</p>
              \${isPremium ? \`<p class="text-xs text-ocean-500">Custo estimado: R$\${dailyCost.toLocaleString('pt-BR')}</p>\` : ''}
            </div>
          </div>
          <div class="p-4 space-y-3">
            <div class="flex items-start gap-3">
              <div class="w-7 h-7 rounded-lg bg-amber-50 flex items-center justify-center flex-shrink-0 mt-0.5">
                <i class="fas fa-sun text-amber-500 text-xs"></i>
              </div>
              <div><p class="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-0.5">Manhã</p><p class="text-sm text-gray-700">\${morningActs}</p></div>
            </div>
            <div class="flex items-start gap-3">
              <div class="w-7 h-7 rounded-lg bg-orange-50 flex items-center justify-center flex-shrink-0 mt-0.5">
                <i class="fas fa-cloud-sun text-orange-500 text-xs"></i>
              </div>
              <div><p class="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-0.5">Tarde</p><p class="text-sm text-gray-700">\${aftActs}</p></div>
            </div>
            <div class="flex items-start gap-3">
              <div class="w-7 h-7 rounded-lg bg-purple-50 flex items-center justify-center flex-shrink-0 mt-0.5">
                <i class="fas fa-moon text-purple-500 text-xs"></i>
              </div>
              <div><p class="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-0.5">Noite</p><p class="text-sm text-gray-700">\${eveActs}</p></div>
            </div>
            \${isPremium ? \`
            <div class="pt-2 border-t border-gray-100 flex items-center gap-4">
              <div class="flex items-center gap-1.5 text-xs text-gray-500"><i class="fas fa-bed text-ocean-400"></i> Hotel 3★ incluso</div>
              <div class="flex items-center gap-1.5 text-xs text-gray-500"><i class="fas fa-utensils text-turq-400"></i> 2 refeições</div>
            </div>
            \` : ''}
          </div>
        </div>
        \`;
      }).join('');
      
      // Check PDF premium
      const pdfBtn = document.getElementById('pdfBtn');
      if (!isPremium) {
        pdfBtn.onclick = () => {
          if (confirm('Exportar em PDF é um recurso Premium. Deseja fazer upgrade?')) {
            window.location.href = '/upgrade';
          }
        };
      }
    }
    
    function exportPDF() {
      alert('Gerando PDF do seu roteiro...');
      // In production: generate actual PDF
    }
    
    function shareTrip() {
      if (navigator.share) {
        navigator.share({ title: 'Meu roteiro GoViajante', url: window.location.href });
      } else {
        navigator.clipboard.writeText(window.location.href);
        alert('Link copiado!');
      }
    }
    
    function saveTrip() {
      const budget = document.getElementById('budget').value;
      const origin = document.getElementById('origin').value;
      const startDate = document.getElementById('startDate').value;
      const duration = parseInt(document.getElementById('duration').value);
      const dests = destinations[selectedDestType] || destinations.nacional;
      const dest = dests[selectedDestIndex];
      
      const trip = {
        id: 'trip_' + Date.now(),
        title: 'Viagem para ' + dest.name,
        destination: dest.name,
        origin: origin,
        startDate: startDate || new Date().toISOString().split('T')[0],
        endDate: '',
        budget: parseFloat(budget),
        spent: 0,
        status: 'planning',
        type: selectedType || 'geral',
        createdAt: new Date().toISOString(),
      };
      
      const trips = JSON.parse(localStorage.getItem('goviajante_trips') || '[]');
      trips.unshift(trip);
      localStorage.setItem('goviajante_trips', JSON.stringify(trips));
      
      // Update user trips count
      const userData = JSON.parse(localStorage.getItem('goviajante_user') || '{}');
      userData.tripsThisMonth = (userData.tripsThisMonth || 0) + 1;
      localStorage.setItem('goviajante_user', JSON.stringify(userData));
      
      goToStep(4);
    }
  </script>
  `;

  return c.html(dashboardLayout('Nova Viagem com IA', content, 'nova-viagem'));
};
