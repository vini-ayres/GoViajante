import { Context } from 'hono'
import { baseHead } from '../lib/layout'

const authLayout = (title: string, content: string) => `
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  ${baseHead(title, `
  <style>
    .auth-bg { background: linear-gradient(135deg, #eff8ff 0%, #f0fdfa 50%, #fdfaf5 100%); }
    .gradient-text { background: linear-gradient(135deg, #0ea0e9, #14b8a6); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
    .gradient-bg { background: linear-gradient(135deg, #0ea0e9, #14b8a6); }
    .input-focus:focus { border-color: #0ea0e9; box-shadow: 0 0 0 3px rgba(14,160,233,0.1); outline: none; }
    .btn-primary { background: linear-gradient(135deg, #0ea0e9, #14b8a6); transition: all 0.3s ease; }
    .btn-primary:hover { opacity: 0.9; transform: translateY(-1px); box-shadow: 0 8px 25px rgba(14,160,233,0.3); }
    .social-btn:hover { border-color: #0ea0e9; background: #eff8ff; }
    @keyframes slideIn { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
    .auth-card { animation: slideIn 0.5s ease; }
    .floating { animation: float 6s ease-in-out infinite; }
    @keyframes float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
  </style>
  `)}
</head>
<body class="auth-bg min-h-screen font-sans">
  ${content}
</body>
</html>
`

export const loginPage = (c: Context) => {
  const html = authLayout('Entrar', `
  <div class="min-h-screen flex">
    <!-- Left Panel -->
    <div class="hidden lg:flex flex-1 gradient-bg items-center justify-center p-12 relative overflow-hidden">
      <div class="absolute inset-0 opacity-10">
        <div class="absolute top-20 left-20 w-64 h-64 bg-white rounded-full blur-3xl"></div>
        <div class="absolute bottom-20 right-20 w-80 h-80 bg-white rounded-full blur-3xl"></div>
      </div>
      <div class="relative text-center text-white max-w-md">
        <div class="text-8xl mb-8 floating">✈️</div>
        <h2 class="text-4xl font-bold mb-4">Bem-vindo de volta!</h2>
        <p class="text-white/80 text-lg leading-relaxed">Continue planejando as viagens dos seus sonhos com a inteligência artificial mais avançada para viajantes.</p>
        <div class="mt-8 flex justify-center gap-6">
          <div class="text-center">
            <div class="text-3xl font-bold">50K+</div>
            <div class="text-white/70 text-sm">Viagens criadas</div>
          </div>
          <div class="text-center">
            <div class="text-3xl font-bold">180+</div>
            <div class="text-white/70 text-sm">Destinos</div>
          </div>
          <div class="text-center">
            <div class="text-3xl font-bold">98%</div>
            <div class="text-white/70 text-sm">Satisfação</div>
          </div>
        </div>
      </div>
    </div>
    
    <!-- Right Panel -->
    <div class="flex-1 flex items-center justify-center p-4 sm:p-8">
      <div class="auth-card w-full max-w-md">
        <!-- Logo -->
        <a href="/" class="flex items-center gap-2.5 mb-8 lg:hidden justify-center">
          <div class="w-10 h-10 rounded-xl gradient-bg flex items-center justify-center shadow-lg">
            <i class="fas fa-paper-plane text-white"></i>
          </div>
          <span class="font-bold text-2xl text-gray-800">GoViajante</span>
        </a>
        
        <div class="bg-white rounded-3xl p-8 shadow-xl border border-gray-100">
          <h1 class="text-2xl font-bold text-gray-900 mb-2">Entrar na sua conta</h1>
          <p class="text-gray-500 text-sm mb-8">Bem-vindo de volta! Por favor insira seus dados.</p>
          
          <form onsubmit="handleLogin(event)" class="space-y-5">
            <div>
              <label class="block text-sm font-semibold text-gray-700 mb-2">E-mail</label>
              <input type="email" id="loginEmail" required placeholder="seu@email.com"
                class="input-focus w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-gray-800 transition-all text-sm"
                value="demo@goviajante.com">
            </div>
            <div>
              <label class="block text-sm font-semibold text-gray-700 mb-2">Senha</label>
              <div class="relative">
                <input type="password" id="loginPassword" required placeholder="••••••••"
                  class="input-focus w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-gray-800 transition-all text-sm pr-12"
                  value="demo123">
                <button type="button" onclick="togglePass('loginPassword', this)" class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                  <i class="fas fa-eye text-sm"></i>
                </button>
              </div>
            </div>
            
            <div class="flex items-center justify-between">
              <label class="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" class="w-4 h-4 accent-ocean-500" checked>
                <span class="text-sm text-gray-600">Lembrar de mim</span>
              </label>
              <a href="#" class="text-sm text-ocean-500 hover:text-ocean-600 font-medium">Esqueceu a senha?</a>
            </div>
            
            <button type="submit" id="loginBtn" class="btn-primary w-full py-3.5 text-white font-bold rounded-2xl text-sm shadow-lg">
              <span id="loginBtnText">Entrar</span>
            </button>
          </form>
          
          <div class="flex items-center gap-3 my-6">
            <div class="flex-1 h-px bg-gray-200"></div>
            <span class="text-gray-400 text-sm">ou continue com</span>
            <div class="flex-1 h-px bg-gray-200"></div>
          </div>
          
          <div class="grid grid-cols-2 gap-3">
            <button onclick="socialLogin('Google')" class="social-btn flex items-center justify-center gap-2 border-2 border-gray-200 rounded-xl py-2.5 text-sm font-medium text-gray-700 transition-all hover:border-ocean-300 hover:bg-ocean-50">
              <i class="fab fa-google text-red-500"></i> Google
            </button>
            <button onclick="socialLogin('Apple')" class="social-btn flex items-center justify-center gap-2 border-2 border-gray-200 rounded-xl py-2.5 text-sm font-medium text-gray-700 transition-all hover:border-ocean-300 hover:bg-ocean-50">
              <i class="fab fa-apple text-gray-800"></i> Apple
            </button>
          </div>
          
          <p class="text-center text-sm text-gray-500 mt-6">
            Não tem conta? <a href="/register" class="text-ocean-500 hover:text-ocean-600 font-bold">Criar grátis</a>
          </p>
        </div>
        
        <!-- Demo hint -->
        <div class="mt-4 p-3 bg-ocean-50 rounded-2xl text-center border border-ocean-100">
          <p class="text-xs text-ocean-600"><i class="fas fa-info-circle mr-1"></i> Demo: <strong>demo@goviajante.com</strong> / <strong>demo123</strong></p>
        </div>
      </div>
    </div>
  </div>

  <script>
    function togglePass(id, btn) {
      const input = document.getElementById(id);
      const icon = btn.querySelector('i');
      if (input.type === 'password') {
        input.type = 'text';
        icon.className = 'fas fa-eye-slash text-sm';
      } else {
        input.type = 'password';
        icon.className = 'fas fa-eye text-sm';
      }
    }
    
    function socialLogin(provider) {
      // Simulate social login with demo account
      const user = { id: 'demo_001', name: 'Ana Beatriz', email: 'demo@goviajante.com', plan: 'premium', tripsThisMonth: 2, joinedAt: '2025-01-15' };
      localStorage.setItem('goviajante_user', JSON.stringify(user));
      window.location.href = '/dashboard';
    }
    
    async function handleLogin(e) {
      e.preventDefault();
      const email = document.getElementById('loginEmail').value;
      const password = document.getElementById('loginPassword').value;
      const btn = document.getElementById('loginBtn');
      const btnText = document.getElementById('loginBtnText');
      
      btn.disabled = true;
      btnText.innerHTML = '<i class="fas fa-circle-notch fa-spin mr-2"></i>Entrando...';
      
      await new Promise(r => setTimeout(r, 1200));
      
      // Simulate authentication
      if (email && password.length >= 6) {
        const isPremium = email.includes('premium') || email === 'demo@goviajante.com';
        const user = {
          id: 'user_' + Date.now(),
          name: email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
          email,
          plan: isPremium ? 'premium' : 'free',
          tripsThisMonth: 0,
          joinedAt: new Date().toISOString()
        };
        localStorage.setItem('goviajante_user', JSON.stringify(user));
        
        const urlParams = new URLSearchParams(window.location.search);
        window.location.href = urlParams.get('redirect') || '/dashboard';
      } else {
        btnText.textContent = 'Entrar';
        btn.disabled = false;
        alert('Por favor, verifique seu e-mail e senha.');
      }
    }
  </script>
  `);
  return c.html(html);
};

export const registerPage = (c: Context) => {
  const plan = c.req.query('plan') || 'free';
  const html = authLayout('Criar Conta', `
  <div class="min-h-screen flex">
    <!-- Left Panel -->
    <div class="hidden lg:flex flex-1 gradient-bg items-center justify-center p-12 relative overflow-hidden">
      <div class="absolute inset-0 opacity-10">
        <div class="absolute top-20 left-20 w-64 h-64 bg-white rounded-full blur-3xl"></div>
        <div class="absolute bottom-20 right-20 w-80 h-80 bg-white rounded-full blur-3xl"></div>
      </div>
      <div class="relative text-center text-white max-w-md">
        <div class="text-8xl mb-8 floating">🌍</div>
        <h2 class="text-4xl font-bold mb-4">Sua próxima aventura começa aqui</h2>
        <p class="text-white/80 text-lg leading-relaxed mb-8">Crie sua conta gratuita e deixe a IA planejar a viagem perfeita para você.</p>
        
        <div class="bg-white/15 backdrop-blur-sm rounded-2xl p-5 border border-white/20 text-left space-y-3">
          ${['Roteiros personalizados em minutos', 'Controle completo de orçamento', 'Sugestões de eventos e promoções', 'IA Concierge 24/7'].map(f => `
          <div class="flex items-center gap-3">
            <div class="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center">
              <i class="fas fa-check text-xs text-white"></i>
            </div>
            <span class="text-sm text-white/90">${f}</span>
          </div>`).join('')}
        </div>
      </div>
    </div>
    
    <!-- Right Panel -->
    <div class="flex-1 flex items-center justify-center p-4 sm:p-8 overflow-y-auto">
      <div class="auth-card w-full max-w-md py-8">
        <a href="/" class="flex items-center gap-2.5 mb-8 lg:hidden justify-center">
          <div class="w-10 h-10 rounded-xl gradient-bg flex items-center justify-center shadow-lg">
            <i class="fas fa-paper-plane text-white"></i>
          </div>
          <span class="font-bold text-2xl text-gray-800">GoViajante</span>
        </a>
        
        ${plan === 'premium' ? `
        <div class="mb-4 p-4 bg-gradient-to-r from-amber-50 to-orange-50 rounded-2xl border border-amber-200 flex items-center gap-3">
          <i class="fas fa-crown text-amber-500 text-xl"></i>
          <div>
            <p class="font-bold text-amber-700 text-sm">Você escolheu o Plano Premium!</p>
            <p class="text-amber-600 text-xs">Crie sua conta para começar sua assinatura</p>
          </div>
        </div>` : ''}
        
        <div class="bg-white rounded-3xl p-8 shadow-xl border border-gray-100">
          <h1 class="text-2xl font-bold text-gray-900 mb-2">Criar conta gratuita</h1>
          <p class="text-gray-500 text-sm mb-8">Comece a planejar suas viagens hoje mesmo!</p>
          
          <form onsubmit="handleRegister(event)" class="space-y-4">
            <div>
              <label class="block text-sm font-semibold text-gray-700 mb-2">Nome completo</label>
              <input type="text" id="regName" required placeholder="Seu nome completo"
                class="input-focus w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-gray-800 transition-all text-sm">
            </div>
            <div>
              <label class="block text-sm font-semibold text-gray-700 mb-2">E-mail</label>
              <input type="email" id="regEmail" required placeholder="seu@email.com"
                class="input-focus w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-gray-800 transition-all text-sm">
            </div>
            <div>
              <label class="block text-sm font-semibold text-gray-700 mb-2">Senha</label>
              <div class="relative">
                <input type="password" id="regPassword" required placeholder="Mínimo 8 caracteres"
                  class="input-focus w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-gray-800 transition-all text-sm pr-12">
                <button type="button" onclick="togglePass('regPassword', this)" class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                  <i class="fas fa-eye text-sm"></i>
                </button>
              </div>
              <div class="mt-2 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                <div id="strengthBar" class="h-full rounded-full transition-all duration-300 w-0"></div>
              </div>
              <p id="strengthText" class="text-xs text-gray-400 mt-1"></p>
            </div>
            
            <div class="flex items-start gap-2">
              <input type="checkbox" id="regTerms" class="w-4 h-4 mt-0.5 accent-ocean-500" required>
              <label for="regTerms" class="text-sm text-gray-600">
                Concordo com os <a href="#" class="text-ocean-500 hover:text-ocean-600">Termos de Uso</a> e 
                <a href="#" class="text-ocean-500 hover:text-ocean-600">Política de Privacidade</a>
              </label>
            </div>
            
            <button type="submit" id="regBtn" class="btn-primary w-full py-3.5 text-white font-bold rounded-2xl text-sm shadow-lg">
              <span id="regBtnText">Criar Conta Grátis</span>
            </button>
          </form>
          
          <div class="flex items-center gap-3 my-5">
            <div class="flex-1 h-px bg-gray-200"></div>
            <span class="text-gray-400 text-sm">ou</span>
            <div class="flex-1 h-px bg-gray-200"></div>
          </div>
          
          <div class="grid grid-cols-2 gap-3">
            <button onclick="socialRegister('Google')" class="social-btn flex items-center justify-center gap-2 border-2 border-gray-200 rounded-xl py-2.5 text-sm font-medium text-gray-700 transition-all hover:border-ocean-300 hover:bg-ocean-50">
              <i class="fab fa-google text-red-500"></i> Google
            </button>
            <button onclick="socialRegister('Apple')" class="social-btn flex items-center justify-center gap-2 border-2 border-gray-200 rounded-xl py-2.5 text-sm font-medium text-gray-700 transition-all hover:border-ocean-300 hover:bg-ocean-50">
              <i class="fab fa-apple text-gray-800"></i> Apple
            </button>
          </div>
          
          <p class="text-center text-sm text-gray-500 mt-5">
            Já tem conta? <a href="/login" class="text-ocean-500 hover:text-ocean-600 font-bold">Entrar</a>
          </p>
        </div>
      </div>
    </div>
  </div>

  <script>
    const selectedPlan = '${plan}';

    function togglePass(id, btn) {
      const input = document.getElementById(id);
      const icon = btn.querySelector('i');
      input.type = input.type === 'password' ? 'text' : 'password';
      icon.className = input.type === 'password' ? 'fas fa-eye text-sm' : 'fas fa-eye-slash text-sm';
    }
    
    document.getElementById('regPassword').addEventListener('input', function() {
      const val = this.value;
      const bar = document.getElementById('strengthBar');
      const text = document.getElementById('strengthText');
      let strength = 0;
      if (val.length >= 8) strength++;
      if (/[A-Z]/.test(val)) strength++;
      if (/[0-9]/.test(val)) strength++;
      if (/[^A-Za-z0-9]/.test(val)) strength++;
      const levels = [
        { w: '25%', color: '#ef4444', label: 'Fraca' },
        { w: '50%', color: '#f59e0b', label: 'Regular' },
        { w: '75%', color: '#0ea0e9', label: 'Boa' },
        { w: '100%', color: '#14b8a6', label: 'Forte' },
      ];
      const l = levels[Math.max(0, strength-1)] || { w: '0%', color: '', label: '' };
      bar.style.width = val.length ? l.w : '0%';
      bar.style.background = l.color;
      text.textContent = val.length ? 'Senha ' + l.label : '';
      text.style.color = l.color;
    });
    
    function socialRegister(provider) {
      const user = { id: 'user_social_' + Date.now(), name: 'Usuário Demo', email: 'demo@goviajante.com', plan: selectedPlan === 'premium' ? 'premium' : 'free', tripsThisMonth: 0, joinedAt: new Date().toISOString() };
      localStorage.setItem('goviajante_user', JSON.stringify(user));
      window.location.href = '/dashboard';
    }
    
    async function handleRegister(e) {
      e.preventDefault();
      const name = document.getElementById('regName').value;
      const email = document.getElementById('regEmail').value;
      const password = document.getElementById('regPassword').value;
      const btn = document.getElementById('regBtn');
      const btnText = document.getElementById('regBtnText');
      
      if (password.length < 8) { alert('Senha deve ter pelo menos 8 caracteres'); return; }
      
      btn.disabled = true;
      btnText.innerHTML = '<i class="fas fa-circle-notch fa-spin mr-2"></i>Criando conta...';
      
      await new Promise(r => setTimeout(r, 1500));
      
      const user = { id: 'user_' + Date.now(), name, email, plan: selectedPlan === 'premium' ? 'premium' : 'free', tripsThisMonth: 0, joinedAt: new Date().toISOString() };
      localStorage.setItem('goviajante_user', JSON.stringify(user));
      
      if (selectedPlan === 'premium') {
        window.location.href = '/upgrade?new=1';
      } else {
        window.location.href = '/dashboard';
      }
    }
  </script>
  `);
  return c.html(html);
};
