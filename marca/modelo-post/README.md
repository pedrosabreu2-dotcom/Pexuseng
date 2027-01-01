# Modelo padrão de fundo dos posts PEXUS (aprovado pelo Pedro em 01/01/2027)

Usar SEMPRE este fundo em posts de feed (1080×1350) e stories (1080×1920), salvo pedido diferente.

Referência: `exemplo-feed.jpg`, `exemplo-story.jpg`. Código base: `conteudo/agenda-aberta-2027/gerar.js`.

## Como é o fundo
- Metade de cima: `fundo-ambiente.jpg` (sala com split e cassete, vista da cidade, faixa de pedra escura com filete azul à esquerda — mesma foto do cartão de visita), `background-size: cover`, altura = 50% da arte.
- Degradê por cima da foto: `linear-gradient(180deg, rgba(0,0,0,.6) 0%, rgba(0,0,0,.2) 30%, rgba(0,0,0,.55) 70%, #000 100%)` — escurece o topo para o logo e funde a foto no preto, sem emenda.
- Metade de baixo: preto `#000` com brilho azul vindo de baixo: `radial-gradient(ellipse at 50% 110%, #0F2A4D 0%, rgba(6,14,26,0) 60%)`.
- Logo metálico `marca/camisa/logo_sem_slogan.png` no topo, centralizado, 430 px, com sombra.

## Tipografia e elementos
- Título: Anton, branco + palavra de destaque em azul `#38D3FF`, com sombra.
- Selo/tag: pílula âmbar `#F29D38` com texto escuro, Montserrat 900.
- Texto: Montserrat 700, `#DCE8F2`. Chips de serviço: borda azul translúcida.
- Chamada: botão verde WhatsApp `#25D366` com o número (21) 99799-0386; linha final com @pexus_eng_sol.
- Fontes em `conteudo/dicas-rio/fonts/`. Story: mesmo layout, com ~140 px livres embaixo para o sticker de link.
