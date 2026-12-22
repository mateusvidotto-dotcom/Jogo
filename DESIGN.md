# Documento de design — Pequenos Caminhos

## 1. Visão do produto

**Nome:** Pequenos Caminhos — uma aventura com Jesus  
**Público principal:** crianças de 3 a 5 anos, com uso acompanhado ou próximo de um adulto.  
**Formato:** jogo 2D de exploração leve, mobile-first, executado no navegador.  
**Duração pretendida:** um passeio de poucos minutos, com começo, três atividades e um encerramento claro.

A experiência não tenta competir com jogos comerciais em quantidade de sistemas. Sua qualidade deve vir de um mundo agradável, personagens simpáticos, interações compreensíveis e mensagens que a criança consiga relacionar com ações reais.

## 2. Princípios de design

1. **Diversão antes de explicação:** a criança faz algo concreto — caminhar, tocar flores, preparar uma mesa e brincar com bolhas — e recebe a mensagem dentro da ação.
2. **Jesus no centro:** Jesus aparece no cenário e é mencionado diretamente na narração. A primeira experiência fala de como ele acolheu as crianças.
3. **Pouca leitura:** instruções curtas, ilustrações grandes e narração opcional em português brasileiro.
4. **Sem pressa e sem punição:** não há cronômetro, vidas, inimigos, derrota, competição, pontuação ou resposta errada.
5. **Um final verdadeiro:** depois das três experiências há uma despedida. Não existe recompensa infinita nem sequência de tarefas para manter a criança jogando.
6. **Aprendizado transferível:** as ações representam gestos que a criança pode fazer fora da tela — acolher, agradecer, ajudar, conversar e brincar com a família.

## 3. Estrutura da experiência

### Abertura

Uma tela ilustrada pergunta “Uma aventura de carinho!” e apresenta uma ação clara: “Começar passeio”. O texto explica a brincadeira em uma única frase.

### Mundo explorável

O Jardim da Galileia é um mapa pequeno, visto de cima, em uma única tela vertical. Uma trilha liga três áreas:

- **Encontro com Jesus:** clareira acolhedora, árvore, banco, Jesus e duas crianças.
- **Casa:** casa colorida, pais, flores e mesa.
- **Piquenique:** toalha, cesta, frutas, familiares e um cachorro.

A criança pode tocar no chão para caminhar ou escolher um dos três cartões grandes para ir diretamente a uma área. Isso reduz a frustração de navegação sem tirar a sensação de mundo aberto.

### Atividade 1 — O encontro com Jesus

A criança toca em três flores para formar um caminho de carinho. A narração apresenta a mensagem: Jesus ama as crianças e as recebeu com carinho. A cena é direta e visual, sem discurso longo.

**Base bíblica de referência:** Marcos 10:13–16, em linguagem infantil parafraseada.

### Atividade 2 — Um gesto em casa

A criança toca em três itens para preparar a mesa. A narração explica que Jesus respeitava Maria e José e que a criança pode demonstrar amor em casa ajudando, agradecendo e falando com carinho.

**Base bíblica de referência:** Lucas 2:51. A aplicação enfatiza respeito e cuidado, sem ensinar obediência cega a qualquer pessoa.

### Atividade 3 — Brincar em família

A criança toca em quatro bolhas grandes. A narração associa a brincadeira compartilhada a carinho, conversa e alegria em família. A tarefa termina quando os objetos daquela cena acabam; não há bolhas reaparecendo sem fim.

### Encerramento

Após as três atividades, a criança recebe uma despedida positiva e um convite para contar a alguém da família uma coisa que aprendeu. A última tela não tem botão de jogar sem parar; é um ponto final natural.

## 4. Direção de arte

### Paleta

| Cor | Uso | Hex |
|---|---|---|
| Verde-jardim | Fundo do mundo e sensação de natureza | `#BFE19A` |
| Verde-folha | Árvores e detalhes vivos | `#80B97D` |
| Verde-menta | Botões, acolhimento e ações positivas | `#54A984` |
| Azul-água | Lago e bolhas | `#9ED8D7` |
| Amarelo-sol | Luz, flores e pontos de atenção | `#F4C56B` |
| Coral | Casa, tecidos e detalhes calorosos | `#E98D83` |
| Creme | Areia, roupa de Jesus e superfícies claras | `#FFFDF5` |
| Lavanda | Variação suave para elementos infantis | `#DCD8F5` |

A regra é usar cores vivas com fundos suaves: contraste suficiente para a criança localizar os elementos, sem saturar a tela inteira.

### Personagens

Os personagens são sprites vetoriais próprios, com silhuetas arredondadas, contornos consistentes, rostos simples e roupas com cores distintas. O protagonista é uma criança genérica, sem personalização complexa. Os familiares e as outras crianças têm aparências diferentes para que a cena pareça povoada, mas não visualmente carregada.

### Representação de Jesus

Jesus é mostrado de costas, com túnica clara e cabelo visível, sem rosto desenhado ou borrado. O objetivo é não inventar uma aparência definitiva. O jogo não diz que “ninguém viu o rosto de Jesus”: isso seria uma afirmação histórica/bíblica imprecisa, pois os Evangelhos descrevem pessoas que conviveram com ele.

### Animação

A animação é deliberadamente pequena: alternância de passos ao caminhar, movimento suave dos marcadores dos lugares e transições curtas nas telas. O mundo não pulsa o tempo todo e não usa efeitos de recompensa exagerados.

## 5. Som e narração

A narração é opcional e usa a tecnologia de voz do navegador (`SpeechSynthesis`) em português (`pt-BR`). Isso evita baixar arquivos grandes e permite que o jogo seja leve. A voz depende do sistema operacional e do navegador; por isso há um botão visível para desligar/ligar e um botão para repetir a fala na atividade.

Não há música de fundo contínua. Isso mantém o jogo calmo e reduz dependência de áudio. Caso uma versão futura receba gravações humanas, elas devem ser curtas, claras, acolhedoras e revisadas por adultos antes de publicação.

## 6. Experiência para 3–5 anos

- Alvos de toque grandes, com ações de um único toque.
- Uma instrução principal por tela.
- Sem menus profundos, inventário, texto obrigatório, digitação ou leitura de números.
- Sem falha: cada toque avança a brincadeira.
- O progresso é visual e discreto, sem nota ou comparação.
- Controles equivalentes por toque e clique; teclado opcional para computador.
- As atividades podem ser feitas com a ajuda de um adulto.

## 7. Prevenção de uso excessivo

O projeto não usa notificações, recompensas variáveis, moedas, caixas, missões diárias, rankings, anúncios, compras, vidas, cronômetros ou rolagem infinita. O progresso não fica salvo para provocar retorno. As três atividades compõem uma sessão pequena; o encerramento sugere conversar com alguém da família.

## 8. Arquitetura técnica

- `index.html`: estrutura semântica e telas.
- `styles.css`: paleta, cartões, diálogos, responsividade e animações CSS.
- `game.js`: desenho do mapa no canvas, movimento, limites do mapa, atividades, progresso e voz.
- `assets/characters.svg`: sprites vetoriais com protagonista, Jesus, familiares, crianças e cachorro.

A publicação é estática. HTML, CSS e JavaScript são suficientes para GitHub Pages. Java não é necessário e não é intercambiável com JavaScript.

## 9. Melhorias futuras possíveis

Estas melhorias não são necessárias para a primeira versão e não devem ser adicionadas automaticamente:

- Gravações humanas curtas, com autorização e revisão de responsáveis.
- Opção de escolher entre dois protagonistas, sem tela longa de personalização.
- Mais uma história bíblica curta, mantendo o limite de tempo e sem aumentar o ciclo de recompensa.
- Teste observado com crianças e responsáveis, verificando se entendem as instruções sem ajuda excessiva.
- Revisão das mensagens por uma pessoa com conhecimento bíblico e por responsáveis das crianças.

## 10. Critério de sucesso

A versão é bem-sucedida quando uma criança consegue, com pouca ajuda, entender onde tocar, completar as três pequenas ações, reconhecer que Jesus acolhia as crianças e relacionar as outras atividades a gestos simples de carinho em casa — e quando o jogo termina de modo tranquilo, sem pedir que ela continue jogando.
