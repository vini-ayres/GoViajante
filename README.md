# GoViajante ✈️

**Agente de Viagens com IA** — Planeje a viagem perfeita com inteligência artificial

## 🌐 Acesso

- **App ao vivo:** https://3000-i93qt78crs53mncwpvw50-2e1b9533.sandbox.novita.ai
- **Demo:** email `demo@goviajante.com` / senha `demo123`

---

## ✅ Funcionalidades Implementadas

### Landing Page Premium
- Hero section cinematográfico com imagem de praia/destino
- Campo interativo com IA respondendo em tempo real
- Seção "Como Funciona" (3 passos)
- Benefícios e comparação com agência tradicional
- Exemplos de roteiros gerados com fotos
- Tabela de planos Grátis vs Premium
- Depoimentos fictícios realistas
- CTA final + Footer profissional

### Sistema de Autenticação
- Tela de login com e-mail/senha + login social simulado
- Tela de cadastro com validação de senha (força)
- Controle de sessão via localStorage
- Redirecionamento automático baseado em autenticação

### Dashboard SaaS
- Sidebar responsiva (mobile-first com toggle)
- Cards de estatísticas (viagens, destinos, orçamento)
- Viagens recentes
- Destinos recomendados pela IA
- Indicador de plano e uso mensal

### Fluxo de Criação de Viagem com IA (4 etapas)
1. **Preferências** — orçamento, origem, datas, tipo, clima
2. **Destinos IA** — 3 sugestões com estimativas de custo
3. **Roteiro** — itinerário completo dia a dia
4. **Confirmação** — salvar e acompanhar

### Controle de Gastos (Premium)
- Dashboard financeiro por categoria
- Gráfico de barras visual
- Adicionar gastos em tempo real
- Simulação de economia IA

### Eventos & Promoções (Premium)
- Alertas de queda de preço em tempo real
- Eventos locais com filtros
- Cupons e promoções exclusivas
- Configuração de notificações

### Sistema de Planos
- **Gratuito:** 2 viagens/mês, máx 3 dias, 2 destinos
- **Premium:** ilimitado + PDF + financeiro + IA Concierge + eventos

---

## 🗺️ Rotas da Aplicação

| Rota | Descrição |
|------|-----------|
| `/` | Landing page |
| `/login` | Login |
| `/register` | Cadastro |
| `/upgrade` | Upgrade Premium |
| `/dashboard` | Dashboard principal |
| `/dashboard/viagens` | Minhas viagens |
| `/dashboard/nova-viagem` | Criar viagem com IA |
| `/dashboard/gastos` | Controle financeiro (Premium) |
| `/dashboard/eventos` | Eventos & promoções (Premium) |
| `/dashboard/perfil` | Perfil do usuário |
| `/dashboard/configuracoes` | Configurações |
| `/dashboard/plano` | Plano e assinatura |
| `/api/health` | Health check |
| `/api/destinations` | Busca de destinos |
| `/api/ai/plan` | Planejamento IA (POST) |
| `/api/prices/flights` | Preços de voos |
| `/api/events` | Eventos locais |

---

## 🏗️ Arquitetura Técnica

```
webapp/
├── src/
│   ├── index.tsx          # App principal + roteamento
│   ├── lib/
│   │   ├── auth.ts        # Tipos e limites de planos
│   │   └── layout.ts      # Layout compartilhado + sidebar
│   └── routes/
│       ├── landing.ts     # Landing page premium
│       ├── auth.ts        # Login + cadastro
│       ├── dashboard.ts   # Dashboard principal
│       ├── newtrip.ts     # Criação de viagem (4 steps)
│       ├── trips.ts       # Lista de viagens
│       ├── finance.ts     # Controle de gastos
│       ├── events.ts      # Eventos e promoções
│       ├── upgrade.ts     # Tela de upgrade
│       ├── profile.ts     # Perfil do usuário
│       ├── settings.ts    # Configurações + plano
│       └── api.ts         # API routes REST
├── public/
│   └── favicon.svg
├── ecosystem.config.cjs   # PM2 config
└── wrangler.jsonc         # Cloudflare config
```

## 💎 Stack Tecnológico

- **Backend:** Hono.js (Cloudflare Workers)
- **Frontend:** HTML + Tailwind CSS (CDN) + Vanilla JS
- **Ícones:** Font Awesome 6
- **Fontes:** Inter + Playfair Display (Google Fonts)
- **Deploy:** Cloudflare Pages
- **PM2:** Processo de desenvolvimento

## 🎨 Design System

- **Cor primária:** Azul oceano (#0ea0e9)
- **Cor secundária:** Turquesa (#14b8a6)
- **Accent:** Âmbar/dourado (Premium)
- **Tipografia:** Inter (sans) + Playfair Display (serif)
- **Bordas:** Arredondadas (xl, 2xl, 3xl)
- **Sombras:** Leves e suaves
- **Animações:** Float, fade-in, slide-up

## 🚀 Próximos Passos

- [ ] Integrar com OpenAI/Claude API para IA real
- [ ] Implementar autenticação real (Auth0/Supabase)
- [ ] Integrar pagamento (Stripe)
- [ ] Cloudflare D1 para persistência de dados
- [ ] Exportação real de PDF (PDF-lib)
- [ ] Notificações push reais
- [ ] Integração com APIs de voos (Amadeus, Skyscanner)
- [ ] App mobile PWA

---

**Plataforma:** Cloudflare Pages  
**Status:** ✅ MVP ao vivo  
**Versão:** 1.0.0  
**Última atualização:** Fevereiro 2026
