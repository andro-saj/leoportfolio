
/**Inicialização de arrays e variáveis usando o código fornecido:

Inclua o código fornecido no arquivo javaScript */

const colors = ['red', 'blue', 'green', 'purple', 'orange', 'pink', 'red', 'blue', 'green', 'purple', 'orange', 'pink'];
let cards = shuffle(colors.concat(colors));
let selectedCards = [];
let score = 0;
let timeLeft = 30;
let gameInterval;

/***array colors: Este array contém valores de cores distintos em strings, representando as cores para os cartões no jogo de memória. Essas cores criam pares para o jogo.

array cards: Inicializado ao embaralhar e anexar o array ‘colors’, este array ‘cards’ contém os valores de cor para os cartões no jogo. A função shuffle utiliza o algoritmo Fisher-Yates para randomizar a ordem das cores e, em seguida, duplica essas cores para criar pares, formando o conjunto de cartões para o jogo.

selectedCards: Esta variável atua como um armazenamento temporário para os cartões atualmente selecionados durante o jogo. Quando um jogador clica em um cartão, ele é adicionado a este array para permitir comparações de pares.

score: Esta variável rastreia a pontuação do jogador ao longo do jogo. A pontuação é incrementada sempre que o jogador combina um par de cartões com sucesso. Ela é atualizada e exibida para refletir o progresso e o desempenho do jogador.

timeLeft: Representa o tempo restante para o jogador completar o jogo. Inicialmente definido para uma duração específica, ele conta regressivamente à medida que o jogo avança. Quando chega a zero, o jogo termina.

gameInterval: Esta variável gerencia o temporizador do jogo. É utilizada para controlar o mecanismo de contagem regressiva para a duração do jogo. O intervalo decrementa continuamente a variável ‘timeLeft’, atualizando o tempo exibido e acionando o fim do jogo quando o tempo expira. */

/***Seleção de elementos DOM:

Para isso, inclua o código fornecido após o código anterior. */

const startbtn = document.getElementById('startbtn');
const gameContainer = document.getElementById('game-container');
const scoreElement = document.getElementById('score');
const timerElement = document.getElementById('timer');


/**startbtn: Esta variável é atribuída ao elemento HTML com o ID ‘startbtn’. Normalmente, representa um elemento de botão destinado a iniciar ou reiniciar o jogo quando clicado. Esta variável permite que o código JavaScript acesse e manipule este elemento de botão específico.

gameContainer: Esta variável é atribuída ao elemento HTML com o ID ‘game-container’; refere-se a um div ou elemento de contêiner que gera dinamicamente cartões para o jogo de memória. Permite que o JavaScript manipule ou anexe elementos filhos (cartões) dentro deste contêiner.

scoreElement: Esta variável representa o elemento HTML com o ID ‘score’. Está associada a um parágrafo ou elemento span que exibe a pontuação do jogador durante o jogo. O JavaScript pode atualizar a pontuação exibida manipulando o conteúdo deste elemento específico.

timerElement: Esta variável refere-se ao elemento HTML identificado pelo ID ‘timer’. Presumivelmente, está vinculada a um parágrafo ou elemento span que exibe o tempo restante para o jogador completar o jogo. O JavaScript pode atualizar este elemento para refletir a contagem regressiva e notificar o jogador sobre o tempo restante.


 */


/***Passo 6: Criar e chamar funções para iniciar o jogo
Crie a função generateCards() responsável por criar dinamicamente os elementos de cartão dentro do contêiner do jogo com base no array 'cards' que contém valores de cores para os cartões. Esta função cria os elementos de cartão dinamicamente dentro da div game-container. Inclua o código fornecido no arquivo javaScript após o código anterior. */


function generateCards() {
    for (const color of cards) {
        const card = document.createElement('div');
        card.classList.add('card');
        card.dataset.color = color;
        card.textContent = '?';
        gameContainer.appendChild(card);
    }
}


/***Utiliza um loop 'for…of' para iterar sobre cada elemento (cor) no array 'cards'. Para cada cor no array 'cards':

Dentro do loop, cria um novo elemento HTML div usando document.createElement('div'). Este elemento 'div' representa um cartão no jogo.

Adiciona uma classe 'card' ao novo elemento 'div' usando card.classList.add('card'). Esta classe pode conter estilos ou regras CSS para estilizar os elementos de cartão.

Define o atributo 'dataset.color' do elemento cartão para o valor da cor atual do array 'cards'. Este ícone representa a cor oculta do cartão até que o jogador clique nele.

O conteúdo de texto de cada cartão é inicialmente definido como um ponto de interrogação ('?') usando card.textContent = '?'. Isso representa que a cor do cartão está oculta até que seja clicada pelo jogador.

Finalmente, o novo elemento de cartão é anexado ao elemento 'gameContainer' como um filho. Esta ação adiciona cada elemento de cartão à interface do jogo dentro do contêiner designado.

A função shuffle() é responsável por embaralhar os elementos de um array em ordem aleatória. Utiliza o algoritmo de embaralhamento Fisher-Yates, um método comum para randomizar a ordem dos elementos em um array. Inclua o código fornecido após a função generateCards(). */


function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

/***Parâmetro do array: Recebe um array como argumento, que contém elementos ainda não embaralhados.

Processo de embaralhamento usando loop pelo array: A função começa iniciando um loop 'for' que itera para trás através do array, começando do último índice (let i = array.length - 1; i > 0; i–).

Seleção de índice aleatório: Dentro de cada iteração, gera um índice aleatório 'j' usando Math.floor(Math.random() * (i + 1)). Este 'j' representa um índice aleatório dentro do array.

Trocando elementos: Em seguida, troca os elementos nos índices 'i' e 'j' usando a atribuição de destruição de array: [array[i], array[j]] = [array[j], array[i]]. Esta linha troca eficientemente os valores nas posições 'i' e 'j' sem precisar de uma variável temporária.

Continuando o loop: O loop continua até terminar de iterar por todo o array, embaralhando os elementos ao longo do caminho.

Retornando o array embaralhado: Uma vez que o loop é concluído, a função retorna o array com seus elementos rearranjados em uma ordem aleatória.

A função handleCardClick(event) gerencia a lógica quando um usuário clica no cartão no jogo de memória. Inclua o código fornecido após a função shuffle(). Vamos detalhar cada passo dentro desta função: */


function handleCardClick(event) {
    const card = event.target;
    if (!card.classList.contains('card') || card.classList.contains('matched')) {
        return;
    }
    card.textContent = card.dataset.color;
    card.style.backgroundColor = card.dataset.color;
    selectedCards.push(card);
    if (selectedCards.length === 2) {
        setTimeout(checkMatch, 500);
    }
}


/***Alvo do evento usando const card = event.target;: Esta linha recupera o elemento que acionou o evento (neste caso, um cartão clicado) e o atribui à variável 'card'.

Verificando o cartão: if (!card.classList.contains('card') || card.classList.contains('matched')) { return; } Esta declaração 'if' verifica se o elemento clicado é um cartão e se já foi combinado. Se alguma das condições for verdadeira:

Se o elemento não for um cartão ou já foi combinado, a função retorna imediatamente, ignorando quaisquer ações adicionais para este clique em particular.
Revelando o cartão:

card.textContent = card.dataset.color;: Define o conteúdo de texto do cartão clicado para o valor armazenado em seu 'dataset.color'. Esta ação revela a cor do cartão mudando o conteúdo de texto para o valor da cor.

card.style.backgroundColor = card.dataset.color;: Altera a cor de fundo do cartão para corresponder à cor revelada.

Gerenciando cartões selecionados:

selectedCards.push(card);: Adiciona o cartão clicado ao array 'selectedCards', indicando que é um dos cartões atualmente escolhidos pelo jogador.
Verificando por combinações:

if (selectedCards.length === 2) { setTimeout(checkMatch, 500); }: Verifica se dois cartões foram selecionados. Se dois cartões foram escolhidos, utiliza 'setTimeout()' para atrasar a execução da função 'checkMatch()' em 500 milissegundos. Este breve atraso permite que o jogador veja ambos os cartões selecionados antes de sua comparação.
A função checkMatch() avalia se os dois cartões selecionados combinam entre si no jogo de memória. Inclua o código fornecido após a função handleCardClick(). */


function checkMatch() {
    const [card1, card2] = selectedCards;
    if (card1.dataset.color === card2.dataset.color) {
        card1.classList.add('matched');
        card2.classList.add('matched');
        score += 2;
        scoreElement.textContent = `Score: ${score}`;
    } else {
        card1.textContent = '?';
        card2.textContent = '?';
        card1.style.backgroundColor = '#ddd';
        card2.style.backgroundColor = '#ddd';
    }
    selectedCards = [];
}

/**Aqui está uma explicação detalhada da função:

Desestruturação dos cartões selecionados:

const [card1, card2] = selectedCards;: Esta linha utiliza a desestruturação de array para atribuir os dois primeiros elementos do array 'selectedCards' a 'card1' e 'card2'. Essas variáveis representam os dois cartões selecionados pelo jogador para comparação.
Comparando as cores dos cartões:

if (card1.dataset.color === card2.dataset.color) { ... }: Verifica se o valor da cor armazenado no atributo 'dataset.color' de 'card1' corresponde ao valor da cor de 'card2'.

Se as cores combinam: Adiciona a classe 'matched' a ambos os cartões usando 'classList.add('matched')', marcando-os como pares combinados no jogo.

Aumenta a 'score' em 2 pontos, pois o jogador conseguiu combinar um par.

Atualiza o 'scoreElement.textContent' para exibir a pontuação atualizada ao jogador.

Gerenciando cartões que não combinam: Se as cores dos dois cartões selecionados não combinam, redefine o conteúdo de texto de ambos os cartões para um ponto de interrogação ('?'), ocultando suas cores novamente.

Define a cor de fundo de ambos os cartões para uma cor padrão ('#ddd'), fornecendo um indicativo visual de que os cartões selecionados não combinaram.
Resetando a seleção:

selectedCards = [];: Limpa o array 'selectedCards' para redefini-lo para o próximo conjunto de seleções de cartões. Esta ação garante que o jogador possa selecionar dois novos cartões após a comparação.
A função startGame() é uma parte fundamental da inicialização e início do jogo de memória. Inclua o código fornecido após a função checkMatch(). */


function startGame() {
    let timeLeft = 30;
    startbtn.disabled = true;
    score = 0; // Redefine a pontuação para zero
    scoreElement.textContent = `Score: ${score}`;
    startGameTimer(timeLeft);
    cards = shuffle(colors.concat(colors));
    selectedCards = [];
    gameContainer.innerHTML = '';
    generateCards();
    gameContainer.addEventListener('click', handleCardClick);
}


/**Aqui está um resumo de suas funcionalidades:

Definindo o estado inicial do jogo:

let timeLeft = 30;: Inicializa a variável 'timeLeft' para 30 segundos, definindo a duração do jogo.

startbtn.disabled = true;: Desabilita o botão 'startbtn' para evitar múltiplas iniciações de jogo simultaneamente, garantindo que um jogo esteja em andamento por vez.

score = 0;: Redefine a variável 'score' para zero, inicializando-a para o novo jogo.

scoreElement.textContent = Score: ${score};: Atualiza a pontuação exibida para mostrar que foi redefinida para zero para o novo jogo.

Iniciando o temporizador do jogo:

startGameTimer(timeLeft);: Inicia o temporizador do jogo, contando regressivamente a partir da duração especificada 'timeLeft'.
Preparando cartões e elementos do jogo:

cards = shuffle(colors.concat(colors));: Embaralha o array 'colors' e o duplica para criar pares para os cartões do jogo.

selectedCards = [];: Limpa o array 'selectedCards' para preparar novas seleções de cartões no próximo jogo.

gameContainer.innerHTML = '';: Limpa o contêiner do jogo, removendo quaisquer cartões existentes de jogos anteriores.

generateCards();: Gera um novo conjunto de cartões dentro do contêiner do jogo chamando a função 'generateCards()', criando um novo layout de jogo para o jogador.

Habilitando o evento de clique nos cartões:

gameContainer.addEventListener('click', handleCardClick);: Adiciona um ouvinte de evento ao contêiner do jogo, habilitando cliques nos cartões e acionando a função 'handleCardClick()' para gerenciar a jogabilidade quando os cartões são clicados.
A função startGameTimer(timeLeft) gerencia o temporizador do jogo, atualizando o tempo exibido e gerenciando o fim do jogo quando o temporizador chega a zero. Inclua após a função startGame(). */

function startGameTimer(timeLeft) {
    timerElement.textContent = `Time Left: ${timeLeft}`;
    gameInterval = setInterval(() => {
        timeLeft--;
        timerElement.textContent = `Time Left: ${timeLeft}`;

        if (timeLeft === 0) {
            clearInterval(gameInterval);
            let timeLeft = 30;
            alert('Game Over!');
            startbtn.disabled = false;
        }
    }, 1000);
}


/**Aqui está uma explicação detalhada de seu funcionamento:

Exibição inicial:

timerElement.textContent = Time Left: ${timeLeft};: Define a exibição inicial do temporizador para mostrar o valor de 'timeLeft', indicando o tempo restante para o jogo.
Configuração do intervalo:

gameInterval = setInterval(() => { ... }, 1000);: Inicia um intervalo que aciona uma função a cada segundo (1000 milissegundos) para atualizar o temporizador.
Contagem regressiva:

timeLeft--;: Decrementa a variável 'timeLeft' a cada segundo dentro do intervalo, simulando a contagem regressiva ao reduzir o tempo restante.
Atualizando o tempo exibido:

timerElement.textContent = Time Left: ${timeLeft};: Atualiza o tempo exibido no elemento HTML ('timerElement') para refletir o valor atualizado de 'timeLeft' após cada decremento.
Fim do jogo:

if (timeLeft === 0) { ... }: Verifica se o tempo restante chega a zero.
Se 'timeLeft' for igual a zero:

clearInterval(gameInterval);: Para o intervalo, efetivamente encerrando o temporizador de contagem regressiva.

let timeLeft = 30;: Esta linha é redundante, pois redeclara 'timeLeft' dentro do escopo deste bloco, redefinindo-o para 30, mas não afeta o 'timeLeft' usado no intervalo.

alert('Game Over!');: Exibe um alerta indicando que o jogo acabou porque o limite de tempo foi alcançado.

startbtn.disabled = false;: Rehabilita o botão 'startbtn', permitindo que o jogador inicie um novo jogo após o término do atual.

Ouvintes de eventos: Para ouvir, o evento de clique startbtn adiciona um ouvinte de evento ao elemento 'startbtn', acionando a função 'startGame' quando o botão é clicado. Inclua o código fornecido no final do arquivo JavaScript. */


startbtn.addEventListener('click', startGame);