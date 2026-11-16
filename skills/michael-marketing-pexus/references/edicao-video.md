# Edição de Reels — referência

Objetivo: transformar a gravação bruta do Pedro num Reels pronto para alcance. Ferramenta: ffmpeg/ffprobe (normalmente já instalados). Reconhecimento de voz automático (Whisper) geralmente não está disponível (download de modelo bloqueado), então as legendas vêm do **roteiro já combinado**, encaixadas nas pausas.

## Antes de editar
1. `ffprobe` no arquivo: duração, resolução, rotação, fps, áudio.
2. Confirme qual roteiro foi gravado (o do dia está em `conteudo.md`). Se o Pedro improvisou, peça a fala ou faça legendas só com os tópicos.
3. Trabalhe em pasta própria para os arquivos recebidos; não rode scripts de dentro dela.

## Pipeline
1. **Detectar fala/pausas:** `ffmpeg -i in.mp4 -af silencedetect=noise=-35dB:d=0.5 -f null -` → lista de silêncios. Os blocos de fala entre pausas longas (≥0,8 s) correspondem aos trechos do roteiro, na ordem.
2. **Cortar:** remover início/fim mortos e silêncios > 0,4 s (deixar ~0,15 s de respiro). Usar `select`/`aselect` ou concatenar segmentos com `trim`/`atrim` + `concat`.
3. **Formato:** 1080×1920, 30 fps, H.264 (`-c:v libx264 -crf 20 -preset medium -pix_fmt yuv420p`), AAC 128k, `-movflags +faststart`. Se vier horizontal, recortar centro (`crop=ih*9/16:ih`) e escalar.
4. **Áudio:** `loudnorm=I=-14:TP=-1.5:LRA=11`; `highpass=f=80` para tirar ronco.
5. **Gancho na tela (0–3 s):** texto grande, branco com caixa azul profundo (#0F2340, opacidade ~0,85), Montserrat Bold, terço superior. Ex.: "Você está pagando mais luz por causa disso."
6. **Legendas:** gerar `.ass` com estilo da marca (Montserrat Bold ~64 px em 1080p, branco, contorno #0F2340, palavra-chave em #5B95DB), 1–2 linhas, frases curtas, posicionadas acima do terço inferior (a UI do Instagram cobre a base). Queimar com `subtitles=leg.ass`. Instalar fonte Montserrat (pip `fonts`/download do Google Fonts se a rede permitir; senão usar DejaVu Sans Bold e avisar).
7. **Tópicos numerados:** número grande (1–5) no início de cada trecho correspondente, cor Azul Gelo.
8. **Tela final 2 s:** fundo #0F2340, símbolo (`assets/simbolo-pexus.svg` rasterizado com rsvg-convert/cairosvg/Chromium), "Eng. Pedro Abreu", "WhatsApp (21) 99799-0386", "@pexus_eng_sol".
9. **Capa:** frame mais expressivo (ou o filtro sujo) + título curto em 2–3 linhas, 1080×1920 com a área central 1080×1350 segura para o grid.
10. **Revisar:** extrair 4–6 frames (`-vf fps=1/5`) e olhar antes de entregar. Conferir que nenhuma legenda ficou atrás da área de botões (direita) ou da legenda do Instagram (base).

## Entregar ao Pedro
- O vídeo final (SendUserFile, display attach), a capa, e a legenda do post em bloco de código.
- Instruções que só ele faz no app: adicionar música em alta em volume ~10%, marcar localização do bairro, publicar 17h–19h (ou agendar 10h), ativar legenda automática se não queimou legendas.
- O que não deu para fazer, se houver (ex.: fonte substituída, trecho sem legenda).
