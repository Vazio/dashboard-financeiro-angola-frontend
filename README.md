# Dashboard Financeiro Angola - Frontend

Frontend do sistema de gestão financeira para Angola, deployado no Vercel.

## 🏗️ Arquitetura

- **Frontend:** Next.js 14 (Vercel)
- **Backend API:** Express.js + Prisma (Oracle Cloud Infrastructure)
- **Banco de Dados:** PostgreSQL
- **Cache:** Redis

## 🚀 Deploy no Vercel

### Via Vercel CLI

```bash
npm install -g vercel
vercel login
vercel
```

### Via Interface Web

1. Acesse [vercel.com](https://vercel.com)
2. Importe este repositório
3. Configure a variável de ambiente:
   - `NEXT_PUBLIC_API_URL=http://129.151.175.107/api`
4. Deploy!

## 🔧 Desenvolvimento Local

```bash
npm install
npm run dev
```

Acesse http://localhost:3000

## 📝 Variáveis de Ambiente

Crie um arquivo `.env.local`:

```env
NEXT_PUBLIC_API_URL=http://129.151.175.107/api
```

## 🌐 Backend

O backend está rodando em:
- URL: http://129.151.175.107
- API: http://129.151.175.107/api
- Health Check: http://129.151.175.107/api/health

## 📚 API Endpoints

- `GET /api/health` - Health check
- `GET /api/stats` - Estatísticas gerais
- `GET /api/transactions` - Listar transações
- `POST /api/transactions` - Criar transação
- `PUT /api/transactions/:id` - Atualizar transação
- `DELETE /api/transactions/:id` - Eliminar transação
- `GET /api/budgets` - Listar orçamentos
- `POST /api/budgets` - Criar orçamento

## 🔒 CORS

O backend está configurado para aceitar requests de:
- `localhost:3000` (desenvolvimento)
- `*.vercel.app` (produção no Vercel)

## 🎯 Features

- ✅ Dashboard com estatísticas em tempo real
- ✅ Gestão de transações (criar, listar, eliminar)
- ✅ Cálculo automático de saldo
- ✅ Interface responsiva
- ✅ Integração completa com API backend

## 📦 Tecnologias

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- React Hooks
