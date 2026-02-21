import { Context } from 'hono'
import { dashboardLayout } from '../lib/layout'

export const financePage = (c: Context) => {
  const content = `
  <script>
    (function(){
      const u=localStorage.getItem('goviajante_user');
      if(!u){window.location.href='/login';return;}
      const user=JSON.parse(u);
      if(user.plan!=='premium'){window.location.href='/upgrade';}
    })();
  </script>
  
  <div class="mb-6">
    <h2 class="text-2xl font-bold text-gray-900">Controle de Gastos</h2>
    <p class="text-gray-500 text-sm mt-1">Acompanhe seu orçamento de viagem em tempo real</p>
  </div>

  <!-- Summary Cards -->
  <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
    <div class="bg-white rounded-2xl p-5 border border-gray-100 card-hover">
      <div class="w-10 h-10 rounded-xl bg-ocean-50 flex items-center justify-center mb-3">
        <i class="fas fa-dollar-sign text-ocean-500"></i>
      </div>
      <div class="text-2xl font-bold text-gray-800" id="totalBudget">R$0</div>
      <p class="text-sm text-gray-500">Orçamento Total</p>
    </div>
    <div class="bg-white rounded-2xl p-5 border border-gray-100 card-hover">
      <div class="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center mb-3">
        <i class="fas fa-credit-card text-red-500"></i>
      </div>
      <div class="text-2xl font-bold text-red-500" id="totalSpent">R$0</div>
      <p class="text-sm text-gray-500">Total Gasto</p>
    </div>
    <div class="bg-white rounded-2xl p-5 border border-gray-100 card-hover">
      <div class="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center mb-3">
        <i class="fas fa-piggy-bank text-emerald-500"></i>
      </div>
      <div class="text-2xl font-bold text-emerald-600" id="totalSaved">R$0</div>
      <p class="text-sm text-gray-500">Disponível</p>
    </div>
    <div class="bg-white rounded-2xl p-5 border border-gray-100 card-hover">
      <div class="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center mb-3">
        <i class="fas fa-chart-pie text-amber-500"></i>
      </div>
      <div class="text-2xl font-bold text-amber-600" id="spentPct">0%</div>
      <p class="text-sm text-gray-500">Do orçamento usado</p>
    </div>
  </div>

  <div class="grid lg:grid-cols-3 gap-6">
    <!-- Chart & Categories -->
    <div class="lg:col-span-2 bg-white rounded-2xl border border-gray-100 p-6">
      <div class="flex items-center justify-between mb-6">
        <h3 class="font-bold text-gray-800">Gastos por Categoria</h3>
        <select id="tripSelector" class="text-sm border border-gray-200 rounded-lg px-3 py-1.5 focus:outline-none focus:border-ocean-400">
          <option>Todas as viagens</option>
        </select>
      </div>
      
      <!-- Simple visual chart -->
      <div class="space-y-4" id="categoryChart">
        <!-- Populated by JS -->
      </div>
      
      <!-- Add expense -->
      <div class="mt-6 pt-5 border-t border-gray-100">
        <h4 class="font-semibold text-gray-700 text-sm mb-4">Registrar gasto</h4>
        <div class="grid sm:grid-cols-4 gap-3">
          <input type="text" id="expenseDesc" placeholder="Descrição" class="sm:col-span-1 border-2 border-gray-200 rounded-xl px-3 py-2 text-sm focus:border-ocean-400 outline-none">
          <select id="expenseCat" class="border-2 border-gray-200 rounded-xl px-3 py-2 text-sm focus:border-ocean-400 outline-none">
            <option>Hospedagem</option>
            <option>Transporte</option>
            <option>Alimentação</option>
            <option>Passeios</option>
            <option>Compras</option>
            <option>Outros</option>
          </select>
          <div class="relative">
            <span class="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-sm font-semibold">R$</span>
            <input type="number" id="expenseAmount" placeholder="0,00" class="w-full border-2 border-gray-200 rounded-xl pl-9 pr-3 py-2 text-sm focus:border-ocean-400 outline-none">
          </div>
          <button onclick="addExpense()" class="bg-gradient-to-r from-ocean-500 to-turq-500 text-white text-sm font-bold rounded-xl px-4 py-2 hover:opacity-90 transition-opacity shadow-sm">
            <i class="fas fa-plus mr-1"></i> Adicionar
          </button>
        </div>
      </div>
    </div>
    
    <!-- Recent expenses -->
    <div class="bg-white rounded-2xl border border-gray-100 p-6">
      <div class="flex items-center justify-between mb-5">
        <h3 class="font-bold text-gray-800">Últimos gastos</h3>
        <button onclick="clearExpenses()" class="text-xs text-red-400 hover:text-red-500 font-medium">Limpar</button>
      </div>
      <div id="expensesList" class="space-y-3">
        <!-- Populated by JS -->
      </div>
    </div>
  </div>

  <!-- Daily Budget Simulation -->
  <div class="mt-6 bg-gradient-to-br from-ocean-50 to-turq-50 rounded-2xl p-6 border border-ocean-100">
    <div class="flex items-center gap-3 mb-4">
      <div class="w-10 h-10 bg-gradient-to-br from-ocean-400 to-turq-400 rounded-xl flex items-center justify-center shadow-md">
        <i class="fas fa-brain text-white"></i>
      </div>
      <div>
        <h3 class="font-bold text-gray-800">Simulação de Economia IA</h3>
        <p class="text-sm text-gray-500">Baseado nos seus padrões de gasto</p>
      </div>
    </div>
    <div class="grid sm:grid-cols-3 gap-4">
      <div class="bg-white rounded-xl p-4 text-center shadow-sm">
        <p class="text-xs text-gray-500 mb-1">Gasto diário atual</p>
        <p class="text-xl font-bold text-gray-800" id="dailyAvg">R$0</p>
      </div>
      <div class="bg-white rounded-xl p-4 text-center shadow-sm">
        <p class="text-xs text-gray-500 mb-1">Meta diária ideal</p>
        <p class="text-xl font-bold text-ocean-600" id="dailyTarget">R$0</p>
      </div>
      <div class="bg-white rounded-xl p-4 text-center shadow-sm">
        <p class="text-xs text-gray-500 mb-1">Economia possível</p>
        <p class="text-xl font-bold text-emerald-600" id="potentialSavings">R$0</p>
      </div>
    </div>
  </div>

  <script>
    const categories = {
      Hospedagem: { icon: 'fa-bed', color: '#0ea0e9', bg: 'bg-ocean-50' },
      Transporte: { icon: 'fa-plane', color: '#14b8a6', bg: 'bg-turq-50' },
      Alimentação: { icon: 'fa-utensils', color: '#f59e0b', bg: 'bg-amber-50' },
      Passeios: { icon: 'fa-map-marked-alt', color: '#8b5cf6', bg: 'bg-purple-50' },
      Compras: { icon: 'fa-shopping-bag', color: '#ec4899', bg: 'bg-pink-50' },
      Outros: { icon: 'fa-ellipsis-h', color: '#6b7280', bg: 'bg-gray-50' },
    };
    
    let expenses = JSON.parse(localStorage.getItem('goviajante_expenses') || '[]');
    
    // Init with demo data
    if (expenses.length === 0) {
      expenses = [
        { id: 1, desc: 'Hotel Pousada Paraíso', cat: 'Hospedagem', amount: 1200, date: '2026-07-15' },
        { id: 2, desc: 'Passagem aérea', cat: 'Transporte', amount: 850, date: '2026-07-14' },
        { id: 3, desc: 'Restaurante Mar Azul', cat: 'Alimentação', amount: 180, date: '2026-07-15' },
        { id: 4, desc: 'Tour ilhas paradisíacas', cat: 'Passeios', amount: 320, date: '2026-07-16' },
        { id: 5, desc: 'Souvenirs artesanato', cat: 'Compras', amount: 250, date: '2026-07-17' },
      ];
      localStorage.setItem('goviajante_expenses', JSON.stringify(expenses));
    }
    
    function updateStats() {
      const trips = JSON.parse(localStorage.getItem('goviajante_trips') || '[]');
      const totalBudget = trips.reduce((a, t) => a + (t.budget || 0), 0);
      const totalSpent = expenses.reduce((a, e) => a + e.amount, 0);
      const available = totalBudget - totalSpent;
      const pct = totalBudget ? Math.round((totalSpent / totalBudget) * 100) : 0;
      
      document.getElementById('totalBudget').textContent = 'R$' + totalBudget.toLocaleString('pt-BR');
      document.getElementById('totalSpent').textContent = 'R$' + totalSpent.toLocaleString('pt-BR');
      document.getElementById('totalSaved').textContent = 'R$' + Math.max(0, available).toLocaleString('pt-BR');
      document.getElementById('spentPct').textContent = pct + '%';
      
      // Daily stats
      const days = 7;
      const daily = Math.round(totalSpent / days);
      const target = Math.round(totalBudget / days * 0.8);
      document.getElementById('dailyAvg').textContent = 'R$' + daily.toLocaleString('pt-BR');
      document.getElementById('dailyTarget').textContent = 'R$' + target.toLocaleString('pt-BR');
      document.getElementById('potentialSavings').textContent = 'R$' + Math.max(0, (daily - target) * days).toLocaleString('pt-BR');
    }
    
    function renderChart() {
      const catTotals = {};
      expenses.forEach(e => { catTotals[e.cat] = (catTotals[e.cat] || 0) + e.amount; });
      const maxVal = Math.max(...Object.values(catTotals), 1);
      
      document.getElementById('categoryChart').innerHTML = Object.entries(catTotals).map(([cat, val]) => {
        const cfg = categories[cat] || categories['Outros'];
        const pct = Math.round((val / maxVal) * 100);
        return \`
        <div class="flex items-center gap-3">
          <div class="w-9 h-9 rounded-lg \${cfg.bg} flex items-center justify-center flex-shrink-0">
            <i class="fas \${cfg.icon} text-sm" style="color:\${cfg.color}"></i>
          </div>
          <div class="flex-1">
            <div class="flex items-center justify-between mb-1">
              <span class="text-sm font-medium text-gray-700">\${cat}</span>
              <span class="text-sm font-bold text-gray-800">R$\${val.toLocaleString('pt-BR')}</span>
            </div>
            <div class="w-full bg-gray-100 rounded-full h-2">
              <div class="h-2 rounded-full transition-all duration-500" style="width:\${pct}%;background:\${cfg.color}"></div>
            </div>
          </div>
        </div>\`;
      }).join('') || '<p class="text-gray-400 text-sm text-center py-4">Nenhum gasto registrado</p>';
    }
    
    function renderExpenses() {
      document.getElementById('expensesList').innerHTML = expenses.slice(-8).reverse().map(e => {
        const cfg = categories[e.cat] || categories['Outros'];
        const dateStr = e.date ? new Date(e.date + 'T12:00:00').toLocaleDateString('pt-BR', { day: 'numeric', month: 'short' }) : '';
        return \`
        <div class="flex items-center gap-3">
          <div class="w-9 h-9 rounded-xl \${cfg.bg} flex items-center justify-center flex-shrink-0">
            <i class="fas \${cfg.icon} text-sm" style="color:\${cfg.color}"></i>
          </div>
          <div class="flex-1 min-w-0">
            <p class="text-sm font-medium text-gray-700 truncate">\${e.desc}</p>
            <p class="text-xs text-gray-400">\${e.cat} • \${dateStr}</p>
          </div>
          <span class="text-sm font-bold text-gray-800 flex-shrink-0">R$\${e.amount.toLocaleString('pt-BR')}</span>
        </div>\`;
      }).join('') || '<p class="text-gray-400 text-sm text-center py-6">Nenhum gasto registrado</p>';
    }
    
    function addExpense() {
      const desc = document.getElementById('expenseDesc').value.trim();
      const cat = document.getElementById('expenseCat').value;
      const amount = parseFloat(document.getElementById('expenseAmount').value);
      
      if (!desc || !amount || amount <= 0) { alert('Preencha descrição e valor'); return; }
      
      expenses.push({ id: Date.now(), desc, cat, amount, date: new Date().toISOString().split('T')[0] });
      localStorage.setItem('goviajante_expenses', JSON.stringify(expenses));
      
      document.getElementById('expenseDesc').value = '';
      document.getElementById('expenseAmount').value = '';
      
      renderAll();
    }
    
    function clearExpenses() {
      if (!confirm('Limpar todos os gastos?')) return;
      expenses = [];
      localStorage.removeItem('goviajante_expenses');
      renderAll();
    }
    
    function renderAll() {
      updateStats();
      renderChart();
      renderExpenses();
    }
    
    renderAll();
  </script>
  `;
  return c.html(dashboardLayout('Controle de Gastos', content, 'gastos', 'premium'));
};
