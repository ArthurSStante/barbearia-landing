# Barbearia Navalha — landing page

Landing page de uma barbearia fictícia: um site modelo para portfólio, desenvolvido por Arthur Stante. Os botões "Agendar" levam ao sistema de agendamento online ([barbearia-agendamento](https://barbearia-agendamento-topaz.vercel.app/agendar), outro projeto); o WhatsApp do rodapé e o botão flutuante levam ao contato do desenvolvedor. O endereço e as redes sociais são de exemplo. A página tem `noindex, nofollow` para não aparecer no Google.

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
| Link dos botões "Agendar"                        | `src/data.ts` (`agendamentoUrl`)          |
| Mensagem pronta do WhatsApp                      | `src/data.ts` (`mensagemWhatsApp`)        |
| Aviso de portfólio (faixa do topo e rodapé)      | `src/data.ts` (`autoria`)                 |
| Títulos e textos de uma seção                    | o componente da seção em `src/components` |
| Cores                                            | `src/app/globals.css` (bloco `:root`)     |
| Fontes, título e descrição para o Google         | `src/app/layout.tsx`                      |
| Ordem das seções                                 | `src/app/page.tsx`                        |
| Estilo dos botões                                | `src/lib/botao.ts`                        |

Para trocar uma foto, coloque o novo arquivo em `public/images/` e aponte o `src` em `src/data.ts` para ele (ex.: `src: "/images/nova.jpg"`), lembrando de atualizar o `alt`.

## Créditos das fotos

Todas as fotos são do [Unsplash](https://unsplash.com), usadas sob a [Licença Unsplash](https://unsplash.com/license), e ficam salvas localmente em `public/images/`.

| Arquivo | Fotógrafo | Foto original |
| --- | --- | --- |
| `hero.jpg` | [Nathon Oski](https://unsplash.com/@onatecan) | [ver no Unsplash](https://unsplash.com/photos/EW_rqoSdDes) |
| `sobre.jpg` | autor não identificado | [arquivo original](https://images.unsplash.com/photo-1512690459411-b9245aed614b) |
| `barbeiro-rafael.jpg` | [Albert Dera](https://unsplash.com/@albertdera) | [ver no Unsplash](https://unsplash.com/photos/ILip77SbmOE) |
| `barbeiro-diego.jpg` | autor não identificado | [arquivo original](https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d) |
| `barbeiro-lucas.jpg` | [Jurica Koletić](https://unsplash.com/@juricakoletic) | [ver no Unsplash](https://unsplash.com/photos/7YVZYZeITc8) |
| `galeria-1.jpg` | [Obi](https://unsplash.com/@obionyeador) | [ver no Unsplash](https://unsplash.com/photos/-sRVfY0f2d8) |
| `galeria-2.jpg` | [Agustin Fernandez](https://unsplash.com/@agustinfernandez) | [ver no Unsplash](https://unsplash.com/photos/1Pmp9uxK8X8) |
| `galeria-3.jpg` | autor não identificado | [arquivo original](https://images.unsplash.com/photo-1622286342621-4bd786c2447c) |
| `galeria-4.jpg` | [Nate Johnston](https://unsplash.com/@natejohnston) | [ver no Unsplash](https://unsplash.com/photos/tgPrIYnW3g4) |
| `galeria-5.jpg` | [Allef Vinicius](https://unsplash.com/@seteph) | [ver no Unsplash](https://unsplash.com/photos/IvQeAVeJULw) |
| `galeria-6.jpg` | [Arthur Humeau](https://unsplash.com/@_aaarthy) | [ver no Unsplash](https://unsplash.com/photos/Twd3yaqA2NM) |
| `galeria-7.jpg` | [Antonio Reynoso](https://unsplash.com/@infantleon) | [ver no Unsplash](https://unsplash.com/photos/_25iXtaa6oY) |
| `galeria-8.jpg` | [delfina pan](https://unsplash.com/@delfipan) | [ver no Unsplash](https://unsplash.com/photos/wJoB8D3hnzc) |

As três fotos marcadas como "autor não identificado" não apareceram nas buscas do Unsplash. Abra o link do arquivo original, encontre a página da foto e complete o nome do fotógrafo, ou troque a foto por outra com autor conhecido.

## Publicar

O deploy é feito na [Vercel](https://vercel.com), ligada ao repositório do GitHub. Cada `git push` na branch `main` publica uma nova versão automaticamente.
