# Convite de Casamento — Sandrielly & Amonael (Vercel + Neon + Blob)

## Requisitos
- Node.js 18+ (recomendado 20)
- Banco Postgres (Neon)
- Vercel Blob habilitado (para upload de imagens)

## Setup rápido
1) Copie `.env.example` para `.env.local` e preencha:
- DATABASE_URL (Neon)
- ADMIN_PASSWORD
- BLOB_READ_WRITE_TOKEN (Blob)

2) Instale dependências:
```bash
npm install
```

3) Gere o Prisma e rode migrations:
```bash
npm run prisma:generate
npm run db:migrate
```

4) Crie dados iniciais (settings + presentes base):
```bash
npm run db:seed
```

5) Rode local:
```bash
npm run dev
```

## Rotas
- `/` Convite
- `/rsvp` Confirmação de presença
- `/presentes` Sugestões de presentes (com imagem “sticker” + valor)
- `/admin` Dashboard RSVP + CSV
- `/admin/settings` Dados do evento + PIX padrão
- `/admin/media` Upload de fotos (Hero + galeria) via Blob
- `/admin/gifts` CRUD de presentes (imagem obrigatória + preço)

## Deploy (Vercel)
- Configure env vars no Vercel: DATABASE_URL, ADMIN_PASSWORD, BLOB_READ_WRITE_TOKEN
- Build command recomendado:
```bash
npx prisma migrate deploy && npm run build
```

## Observação de segurança
Não compartilhe DATABASE_URL/credenciais em mensagens ou repositórios públicos.


## Melhorias visuais (incluídas)
- Tipografia premium (script + serif + sans via next/font)
- Animações suaves (Framer Motion)
- Seções completas no convite: contagem regressiva, cerimônia, dress code, galeria e FAQ
- Presentes com filtros, ordenação, timer de reserva e cards “luxo”


## Tema: Luxo moderno
- Tipografia Inter + DM Serif Display
- Layout minimalista, muito espaço em branco e detalhes olive discretos
