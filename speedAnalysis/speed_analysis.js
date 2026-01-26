/**No speed_analysis.js, crie a variável de texto de teste com qualquer frase usada para digitação. Em seguida, inicialize duas variáveis chamadas startTime e endTime. */

let testText = "The quick brown fox jumps over the lazy dog.";
let startTime, endTime;

/**Crie a função startTest para iniciar o teste de velocidade de digitação. Para isso, inclua o código fornecido no arquivo speed_analysis.js. */

function startTest() {
// Define o texto de teste
document.getElementById("inputText").value = testText;

// Redefine a entrada e saída do usuário
let userInput = document.getElementById("userInput");
userInput.value = "";
userInput.readOnly = false;
userInput.focus();

document.getElementById("output").innerHTML = "";

// Inicia o cronômetro
startTime = new Date().getTime();
}

/**Ele acessa o elemento da área de texto no documento HTML usando o ID inputText. Isso define o valor da área de texto inputText para uma variável ou valor chamado testText.

Além disso, a função limpa o conteúdo existente dentro de um elemento HTML específico com o ID output. Esses elementos servem para exibir os resultados do teste e o cronômetro durante a avaliação. Redefinir seu innerHTML para uma string vazia prepara o espaço para mostrar novos resultados e garante que o cronômetro comece do zero quando o teste começa.

Além disso, a função startTest() lida com a inicialização do rastreamento do tempo. Ela captura o timestamp atual usando o new Date().getTime() e o armazena como a variável startTime, sinalizando o início do teste.

 */

/**Crie uma função endTest para encerrar o teste e exibir os resultados quando o usuário terminar o texto. Para isso, inclua o código fornecido no arquivo speed_analysis.js após o código da função acima.

 */

 function endTest() {
            endTime = new Date().getTime();

            // Desabilita a entrada do usuário
            document.getElementById("userInput").readOnly = true;

            // Calcula o tempo decorrido e palavras por minuto (WPM)
            var timeElapsed = (endTime - startTime) / 1000; // em segundos
            var userTypedText = document.getElementById("userInput").value;

            // Divide o texto usando regex para contar as palavras corretamente
            var typedWords = userTypedText.split(/\s+/).filter(function (word) {
                return word !== "";
            }).length;

            var wpm = 0; // Valor padrão

            if (timeElapsed !== 0 && !isNaN(typedWords)) {
                wpm = Math.round((typedWords / timeElapsed) * 60);
            }

            // Exibe os resultados
            var outputDiv = document.getElementById("output");
            outputDiv.innerHTML = "<h2>Resultados do Teste de Digitação:</h2>" +
                "<p>Palavras Digitadas: " + typedWords + "</p>" +
                "<p>Tempo Decorrido: " + timeElapsed.toFixed(2) + " segundos</p>" +
                "<p>Palavras Por Minuto (WPM): " + wpm + "</p>";
            }


            /** */