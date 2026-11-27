# Projeto: Landing page Barbearia (portfólio)

## Objetivo
Landing page de uma barbearia fictícia chamada "Barbearia Navalha".
Meta principal: levar o visitante a clicar no WhatsApp para agendar.

## Stack
- Next.js (App Router) + TypeScript
- Tailwind CSS
- Sem banco de dados: serviços, preços, depoimentos e horários em src/data.ts
- next/image para imagens
- Deploy na Vercel

## Estrutura da página (nesta ordem)
1. Header: logo, menu âncora e botão "Agendar"
2. Hero: título forte, imagem e botão WhatsApp
3. Serviços e preços em cards
4. Sobre a barbearia e os barbeiros
5. Galeria de cortes
6. Depoimentos de clientes
7. Horários de funcionamento + mapa (iframe do Google Maps)
8. Rodapé + botão WhatsApp flutuante

## Regras
- Mobile first. Testar em 375px, 768px e 1440px.
- Botões WhatsApp usam https://wa.me/55XXXXXXXXXXX?text=... com mensagem pronta.
- Componentes pequenos, um por seção, em src/components.
- Textos em português do Brasil.
- Acessibilidade: alt em todas as imagens, contraste AA, foco visível.
- Visual escuro e elegante (preto, dourado, branco), tipografia marcante.
- Explique em comentários curtos as partes menos óbvias do código,
  porque o dono do projeto precisa entender e manter o código.
