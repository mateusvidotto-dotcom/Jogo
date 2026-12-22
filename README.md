# Pequenos Caminhos — uma aventura com Jesus

Um jogo web curto, colorido e explorável, pensado para crianças de aproximadamente 3 a 5 anos. O projeto foi construído para funcionar em celular, tablet e computador, sem conta, anúncios, compras, pontuação competitiva ou coleta de dados.

## Como jogar

1. Abra `index.html` em um navegador moderno.
2. Toque em **Começar passeio**.
3. Toque em um lugar do mapa ou use os três cartões abaixo do mapa.
4. No mapa, toque no chão para fazer o personagem caminhar.
5. Em cada lugar, conclua uma atividade simples tocando nos desenhos.

O jogo tem três pequenas experiências:

- **O encontro com Jesus:** uma atividade com flores e uma mensagem direta sobre Jesus acolher e amar as crianças.
- **Um gesto em casa:** preparar a mesa e conversar sobre respeito, gratidão e ajuda à família.
- **Brincar em família:** estourar algumas bolhas e lembrar a alegria de conversar e brincar juntos.

Ao concluir as três atividades, o passeio termina em uma tela calma de despedida. Não há cronômetro, vidas, punições, sequência diária, baús, recompensas aleatórias ou rolagem infinita.

## Controles

- **Celular/tablet:** toque no mapa para caminhar; toque em um dos três cartões para ir diretamente a um lugar; toque nos desenhos para interagir.
- **Computador:** clique nos mesmos elementos. As setas do teclado ou `W`, `A`, `S`, `D` também movem o personagem.
- **Narração:** o botão “Som ligado/desligado” controla a fala. O jogo usa a voz em português disponibilizada pelo próprio navegador/sistema por meio de `SpeechSynthesis`. A voz exata pode variar conforme o aparelho; não são baixados arquivos de áudio.

## Arquivos

```text
pequenos-caminhos/
├── index.html              # Estrutura e telas
├── styles.css              # Aparência, responsividade e animações CSS
├── game.js                 # Mundo, movimento, atividades, progresso e narração
├── README.md               # Este guia
└── assets/
    └── characters.svg      # Folha de sprites vetoriais originais
```

O personagem principal, Jesus, os familiares e as outras crianças são sprites vetoriais dentro de `assets/characters.svg`. O mundo, as árvores, a casa, o lago, a trilha e o piquenique são desenhados no canvas por `game.js`.

## Publicar no GitHub Pages

1. Crie um repositório no GitHub, por exemplo `pequenos-caminhos`.
2. Envie **todo o conteúdo desta pasta**, preservando a pasta `assets`.
3. No repositório, abra **Settings → Pages**.
4. Em **Build and deployment**, selecione **Deploy from a branch**.
5. Escolha a branch principal (`main`) e a pasta `/ (root)`, depois salve.
6. Aguarde o GitHub Pages publicar o site e abra o endereço exibido na própria página de configurações.

Não remova nem renomeie `assets/characters.svg`, `styles.css` ou `game.js` sem atualizar os caminhos correspondentes no HTML.

## Decisões pedagógicas e visuais

- Frases curtas, instruções concretas e narração opcional para pré-leitores.
- Áreas de toque grandes, sem exigir leitura para concluir as tarefas.
- Atividades finitas, sem velocidade obrigatória, competição ou penalidade por errar.
- Mensagens cristãs diretas, em linguagem simples, com referências narrativas aos Evangelhos.
- A representação de Jesus é vista de costas: o rosto não é mostrado nesta interpretação visual. O jogo não afirma que ninguém viu o rosto de Jesus; os Evangelhos descrevem pessoas que conviveram com ele. A intenção é apenas não inventar uma aparência visual definitiva.
- A parte sobre família ensina gentileza, gratidão e ajuda concreta, sem sugerir obediência cega a qualquer pessoa.

## Tecnologias

- **HTML** para a estrutura.
- **CSS** para o estilo e adaptação a telas pequenas.
- **JavaScript** para movimento, canvas, interações e narração.

Observação: Java e JavaScript são linguagens diferentes. Para um jogo estático que será publicado diretamente no GitHub Pages, JavaScript é a opção adequada; não é necessário servidor Java.

## Privacidade e funcionamento

O jogo não possui analytics, login, anúncios, compras, formulários ou envio de dados. O progresso existe apenas enquanto a página está aberta e é reiniciado quando a página é recarregada. A narração depende do suporte do navegador e das vozes instaladas no aparelho.
