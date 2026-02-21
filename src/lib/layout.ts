// Shared layout components

export const baseHead = (title: string, extraHead = '') => `
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title} — GoViajante</title>
  <link rel="icon" type="image/svg+xml" href="/favicon.svg">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Playfair+Display:wght@400;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">
  <script src="https://cdn.tailwindcss.com"></script>
  <script>
    tailwind.config = {
      theme: {
        extend: {
          colors: {
            ocean: { 50:'#eff8ff', 100:'#dbeffe', 200:'#bfe3fd', 300:'#7dd0fc', 400:'#38b9f9', 500:'#0ea0e9', 600:'#0280c7', 700:'#0367a2', 800:'#075785', 900:'#0c4a6e' },
            sand: { 50:'#fdfaf5', 100:'#f9f2e3', 200:'#f0e3c3', 300:'#e5cf9b', 400:'#d9b56d', 500:'#c99b49', 600:'#b0823d', 700:'#8f6633', 800:'#73512c', 900:'#5e4226' },
            turq: { 50:'#f0fdfa', 100:'#ccfbf1', 200:'#99f6e4', 300:'#5eead4', 400:'#2dd4bf', 500:'#14b8a6', 600:'#0d9488', 700:'#0f766e', 800:'#115e59', 900:'#134e4a' },
          },
          fontFamily: {
            sans: ['Inter', 'sans-serif'],
            serif: ['Playfair Display', 'serif'],
          }
        }
      }
    }
  </script>
  ${extraHead}
`;

export const dashboardLayout = (title: string, content: string, activeMenu: string, userPlan = 'free') => `
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  ${baseHead(title, `
  <style>
    .sidebar-item.active { background: linear-gradient(135deg, #0ea0e9, #14b8a6); color: white; }
    .sidebar-item.active i { color: white; }
    .sidebar-item:hover:not(.active) { background: #eff8ff; color: #0ea0e9; }
    .sidebar-item:hover:not(.active) i { color: #0ea0e9; }
    .premium-lock { position:relative; }
    .premium-lock::after { content:''; position:absolute; inset:0; background:rgba(255,255,255,0.7); border-radius:inherit; backdrop-filter:blur(2px); }
    .gradient-text { background: linear-gradient(135deg, #0ea0e9, #14b8a6); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
    .card-hover { transition: all 0.3s ease; }
    .card-hover:hover { transform: translateY(-4px); box-shadow: 0 20px 40px rgba(14,160,233,0.15); }
    ::-webkit-scrollbar { width: 6px; }
    ::-webkit-scrollbar-track { background: #f1f5f9; }
    ::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 3px; }
    .mobile-overlay { display: none; }
    @media(max-width:1024px) {
      .sidebar { transform: translateX(-100%); transition: transform 0.3s ease; }
      .sidebar.open { transform: translateX(0); }
      .mobile-overlay.show { display: block; }
    }
  </style>
  `)}
</head>
<body class="bg-gray-50 font-sans">
  <!-- Mobile Overlay -->
  <div class="mobile-overlay fixed inset-0 bg-black/40 z-40" id="mobileOverlay" onclick="closeSidebar()"></div>

  <div class="flex h-screen overflow-hidden">
    <!-- SIDEBAR -->
    <aside id="sidebar" class="sidebar fixed lg:static inset-y-0 left-0 w-64 bg-white border-r border-gray-100 flex flex-col z-50 shadow-xl lg:shadow-none">
      <!-- Logo -->
      <div class="p-6 border-b border-gray-100">
        <a href="/" class="flex items-center gap-2">
          <div class="w-9 h-9 rounded-xl bg-gradient-to-br from-ocean-500 to-turq-500 flex items-center justify-center">
            <i class="fas fa-paper-plane text-white text-sm"></i>
          </div>
          <span class="font-bold text-xl text-gray-800">GoViajante</span>
        </a>
        <!-- Plan Badge -->
        <div class="mt-3">
          ${userPlan === 'premium' 
            ? `<span class="inline-flex items-center gap-1 px-3 py-1 bg-gradient-to-r from-amber-400 to-orange-400 text-white text-xs font-bold rounded-full"><i class="fas fa-crown text-xs"></i> Premium</span>`
            : `<span class="inline-flex items-center gap-1 px-3 py-1 bg-gray-100 text-gray-500 text-xs font-medium rounded-full"><i class="fas fa-user text-xs"></i> Plano Gratuito</span>`
          }
        </div>
      </div>

      <!-- Navigation -->
      <nav class="flex-1 p-4 space-y-1 overflow-y-auto">
        <p class="text-xs font-semibold text-gray-400 uppercase tracking-wider px-3 mb-2">Principal</p>
        
        <a href="/dashboard" class="sidebar-item ${activeMenu === 'dashboard' ? 'active' : ''} flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-600 transition-all">
          <i class="fas fa-compass w-5 text-center text-gray-400"></i>
          <span>Dashboard</span>
        </a>
        
        <a href="/dashboard/viagens" class="sidebar-item ${activeMenu === 'viagens' ? 'active' : ''} flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-600 transition-all">
          <i class="fas fa-suitcase-rolling w-5 text-center text-gray-400"></i>
          <span>Minhas Viagens</span>
        </a>
        
        <a href="/dashboard/nova-viagem" class="sidebar-item ${activeMenu === 'nova-viagem' ? 'active' : ''} flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-600 transition-all">
          <i class="fas fa-plus-circle w-5 text-center text-gray-400"></i>
          <span>Nova Viagem</span>
        </a>

        <p class="text-xs font-semibold text-gray-400 uppercase tracking-wider px-3 mt-4 mb-2">Premium</p>
        
        <a href="${userPlan === 'premium' ? '/dashboard/gastos' : '/upgrade'}" class="sidebar-item ${activeMenu === 'gastos' ? 'active' : ''} flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-600 transition-all relative">
          <i class="fas fa-wallet w-5 text-center text-gray-400"></i>
          <span>Controle de Gastos</span>
          ${userPlan !== 'premium' ? `<i class="fas fa-lock text-xs text-amber-400 ml-auto"></i>` : ''}
        </a>
        
        <a href="${userPlan === 'premium' ? '/dashboard/eventos' : '/upgrade'}" class="sidebar-item ${activeMenu === 'eventos' ? 'active' : ''} flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-600 transition-all">
          <i class="fas fa-calendar-star w-5 text-center text-gray-400"></i>
          <span>Eventos & Promoções</span>
          ${userPlan !== 'premium' ? `<i class="fas fa-lock text-xs text-amber-400 ml-auto"></i>` : ''}
        </a>

        <p class="text-xs font-semibold text-gray-400 uppercase tracking-wider px-3 mt-4 mb-2">Conta</p>
        
        <a href="/dashboard/perfil" class="sidebar-item ${activeMenu === 'perfil' ? 'active' : ''} flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-600 transition-all">
          <i class="fas fa-user-circle w-5 text-center text-gray-400"></i>
          <span>Perfil</span>
        </a>
        
        <a href="/dashboard/plano" class="sidebar-item ${activeMenu === 'plano' ? 'active' : ''} flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-600 transition-all">
          <i class="fas fa-crown w-5 text-center text-gray-400"></i>
          <span>Plano & Assinatura</span>
        </a>
        
        <a href="/dashboard/configuracoes" class="sidebar-item ${activeMenu === 'config' ? 'active' : ''} flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-600 transition-all">
          <i class="fas fa-cog w-5 text-center text-gray-400"></i>
          <span>Configurações</span>
        </a>
      </nav>

      <!-- User Footer -->
      <div class="p-4 border-t border-gray-100">
        <div class="flex items-center gap-3">
          <div class="w-9 h-9 rounded-full bg-gradient-to-br from-ocean-400 to-turq-400 flex items-center justify-center text-white font-bold text-sm" id="sidebarAvatar">U</div>
          <div class="flex-1 min-w-0">
            <p class="text-sm font-semibold text-gray-800 truncate" id="sidebarName">Usuário</p>
            <p class="text-xs text-gray-400 truncate" id="sidebarEmail">user@email.com</p>
          </div>
          <button onclick="logout()" class="text-gray-400 hover:text-red-400 transition-colors" title="Sair">
            <i class="fas fa-sign-out-alt"></i>
          </button>
        </div>
      </div>
    </aside>

    <!-- MAIN CONTENT -->
    <div class="flex-1 flex flex-col overflow-hidden">
      <!-- Top Bar -->
      <header class="bg-white border-b border-gray-100 px-4 lg:px-6 py-4 flex items-center justify-between">
        <div class="flex items-center gap-4">
          <button onclick="toggleSidebar()" class="lg:hidden text-gray-500 hover:text-gray-700">
            <i class="fas fa-bars text-xl"></i>
          </button>
          <div>
            <h1 class="text-lg font-bold text-gray-800" id="pageTitle">${title}</h1>
          </div>
        </div>
        <div class="flex items-center gap-3">
          ${userPlan !== 'premium' ? `
          <a href="/upgrade" class="hidden sm:flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-amber-400 to-orange-400 text-white text-sm font-semibold rounded-xl hover:opacity-90 transition-all shadow-sm">
            <i class="fas fa-crown text-xs"></i>
            Upgrade Premium
          </a>
          ` : ''}
          <button class="relative p-2 text-gray-400 hover:text-ocean-500 transition-colors">
            <i class="fas fa-bell text-lg"></i>
            <span class="absolute top-1.5 right-1.5 w-2 h-2 bg-red-400 rounded-full"></span>
          </button>
        </div>
      </header>

      <!-- Page Content -->
      <main class="flex-1 overflow-y-auto p-4 lg:p-6">
        ${content}
      </main>
    </div>
  </div>

  <script>
    function toggleSidebar() {
      const sidebar = document.getElementById('sidebar');
      const overlay = document.getElementById('mobileOverlay');
      sidebar.classList.toggle('open');
      overlay.classList.toggle('show');
    }
    function closeSidebar() {
      const sidebar = document.getElementById('sidebar');
      const overlay = document.getElementById('mobileOverlay');
      sidebar.classList.remove('open');
      overlay.classList.remove('show');
    }
    function logout() {
      localStorage.removeItem('goviajante_user');
      window.location.href = '/login';
    }
    // Load user info
    (function() {
      const userData = localStorage.getItem('goviajante_user');
      if (userData) {
        try {
          const user = JSON.parse(userData);
          const nameEl = document.getElementById('sidebarName');
          const emailEl = document.getElementById('sidebarEmail');
          const avatarEl = document.getElementById('sidebarAvatar');
          if (nameEl) nameEl.textContent = user.name || 'Usuário';
          if (emailEl) emailEl.textContent = user.email || '';
          if (avatarEl) avatarEl.textContent = (user.name || 'U')[0].toUpperCase();
        } catch(e) {}
      }
    })();
  </script>
</body>
</html>
`;
