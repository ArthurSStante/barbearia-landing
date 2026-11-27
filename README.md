# Barbearia Navalha — landing page

Landing page de uma barbearia fictícia (projeto de portfólio). Objetivo: levar o visitante a agendar pelo WhatsApp.

Feita com Next.js 16 (App Router), React 19, TypeScript e Tailwind CSS 4. Não tem banco de dados.

## Rodar no seu computador

```bash
npm install      # só na primeira vez
npm run dev      # abre em http://localhost:3000
```

Antes de publicar, confira se tudo compila:

```bash
npm run lint
npm run build
```

## Onde mudar cada coisa

| Quero mudar...                                   | Arquivo                                   |
| ------------------------------------------------ | ----------------------------------------- |
| Nome, WhatsApp, endereço, preços, fotos, horários | `src/data.ts`                             |
| Mensagens prontas do WhatsApp                    | `src/data.ts` (objeto `mensagens`)        |
| Títulos e textos de uma seção                    | o componente da seção em `src/components` |
| Cores                                            | `src/app/globals.css` (bloco `:root`)     |
| Fontes, título e descrição para o Google         | `src/app/layout.tsx`                      |
| Ordem das seções                                 | `src/app/page.tsx`                        |
| Estilo dos botões                                | `src/lib/botao.ts`                        |

Fotos: vêm do [Unsplash](https://unsplash.com). Para trocar, use o id da foto (o trecho depois de `photo-` no link) na função `unsplash(...)` em `src/data.ts`. Para usar fotos próprias, coloque o arquivo em `public/images/` e use `src: "/images/nome.jpg"`.

## Publicar

O deploy é feito na [Vercel](https://vercel.com), ligada ao repositório do GitHub. Cada `git push` na branch `main` publica uma nova versão automaticamente.
