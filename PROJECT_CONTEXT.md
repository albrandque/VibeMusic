# 🎧 VibeMusic — Contexto do Projeto

## O que é
VibeMusic é uma plataforma de descoberta musical inteligente que usa IA para identificar a "vibe" de uma música e recomendar músicas semelhantes.

## Stack Tecnológica
- **Frontend**: Next.js 14 (App Router) + TypeScript + Tailwind CSS
- **Backend**: Next.js API Routes
- **Banco de Dados**: Supabase (PostgreSQL) + Drizzle ORM
- **IA**: OpenAI GPT-4o para análise de vibe
- **Música**: Spotify API + Last.fm API
- **Auth**: JWT com cookies HttpOnly
- **Deploy**: Vercel (frontend) + Supabase (banco)

## Estrutura de Pastas
```
vibemusic/
├── src/
│   ├── app/           → Páginas e rotas (Next.js App Router)
│   ├── components/    → Componentes React reutilizáveis
│   ├── lib/           → Clientes de APIs externas
│   ├── services/      → Lógica de negócio
│   ├── hooks/         → React hooks customizados
│   ├── types/         → Tipos TypeScript
│   └── utils/         → Funções utilitárias
├── db/                → Schema e migrations do banco
└── docs/              → Documentação
```

## Fluxo Principal
1. Usuário busca música por nome, artista ou link
2. Sistema consulta Spotify/Last.fm para dados da música
3. IA analisa: emoção, energia, atmosfera, BPM, instrumentação
4. Sistema retorna músicas com vibe similar
5. Usuário pode ouvir preview, salvar em playlist, explorar artistas

## Variáveis de Ambiente Necessárias
Veja `.env.example` para todas as variáveis.