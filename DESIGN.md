# Pequenos Caminhos v2 — design de jogo

## Direção criativa
Preservar a identidade Pequenos Caminhos, os sprites originais em `assets/characters.svg` e o tom de livro ilustrado infantil. A atualização amplia o jardim original para uma aventura com mapa e seis capítulos bíblicos, cada qual com uma paisagem, objetivo e interação próprios.

## Público e princípios
- Crianças de 3 a 5 anos; controles simples por toque e alvos grandes.
- Narração curta opcional, com o texto essencial também visível.
- Sem derrotas punitivas, cronômetros, placares competitivos, anúncios, compras ou recompensas infinitas.
- Caminho de progressão finito, com conclusão clara e convite para conversar e brincar com a família.
- Progresso salvo apenas no armazenamento local do navegador.

## Mapa
Uma trilha ilustrada une seis paradas. Cada parada mostra seu número, título e estado (disponível, concluída ou bloqueada). A próxima fase é liberada ao concluir a anterior; fases concluídas podem ser revisitadas. O mapa apresenta lago, casas, árvores, piquenique, flores e caminhos em tons suaves.

## Capítulos
1. **Jesus recebe as crianças** — Marcos 10:13–16. Encontrar cinco flores e enfeitar o caminho. Ensina acolhimento e o amor de Jesus pelas crianças.
2. **O lanche compartilhado** — João 6:1–13. Reunir pães e peixes e tocar na cesta para compartilhar. Ensina partilha.
3. **Jesus acalma a tempestade** — Marcos 4:35–41. Tocar nas nuvens até o céu ficar tranquilo. Ensina cuidado e confiança em Deus.
4. **Um dia na casa de Nazaré** — Lucas 2:51–52. Organizar objetos na mesa. Ensina que pequenas ajudas e respeito fazem parte do cuidado familiar.
5. **O bom samaritano** — Lucas 10:25–37. Reunir água, pão e manta e levar ao viajante. Ensina amor ao próximo por gestos concretos.
6. **Jesus ensina a orar** — Mateus 6:9–13. Acender luzes no jardim. Ensina gratidão e conversa com Deus.

## Personagens e sprites
A folha de sprites original não deve ser substituída. O protagonista utiliza a vista de costas existente; Jesus também aparece somente de costas, sem rosto desenhado. A escolha é artística, sem acrescentar afirmações doutrinárias sobre a aparência de Jesus.

## Áudio e acessibilidade
A narração usa SpeechSynthesis do navegador em pt-BR, quando disponível. O jogo permanece jogável sem som. Botões de HTML dão acesso às fases além do mapa em canvas; há foco visível e suporte a preferência de movimento reduzido.

## Privacidade e publicação
Sem conta, telemetria própria ou envio de progresso a servidor. O progresso é salvo em localStorage. O jogo é estático e compatível com GitHub Pages; HTML, CSS e JavaScript ficam separados.
