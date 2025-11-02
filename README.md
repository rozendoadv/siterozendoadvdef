# Rozendo Advocacia — Site (Vite + React)

Este pacote contém o site pronto para deploy na **Vercel**.

## Scripts
- `npm install`
- `npm run dev` — desenvolvimento
- `npm run build` — build de produção (saída em `dist/`)
- `npm run preview` — prévia local do build

## Deploy na Vercel (passo a passo)
1. Crie um repositório no GitHub e suba estes arquivos, ou carregue o `.zip` diretamente ao criar um novo projeto na Vercel.
2. Framework: **Vite**
3. Build Command: **npm run build**
4. Output Directory: **dist**
5. Root Directory: **/** (padrão)
6. Variáveis de ambiente: não há obrigatórias.
7. As rotas SPA já estão tratadas via `vercel.json` (fallback para `index.html`).

## Substituir o logotipo
- Coloque o arquivo oficial como **`/public/logo.svg`** (substitui o placeholder).

## SEO
- Edite `index.html` para ajustar `<title>`, `description` e `og:*` se necessário.
- `public/sitemap.xml` e `public/robots.txt` já incluídos.

## Suporte a âncoras/rotas antigas
A aplicação tenta mapear `pathname` para âncoras das seções; por exemplo:
- `/negativacao` → rola até a seção com id `negativacao`.
- `/rmc` → rola até a seção com id `rmc`.

