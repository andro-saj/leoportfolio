/***Passo 3: Definindo objeto e variáveis para XMLHttpRequest
Declare variáveis para XMLHttpRequest e arquivo JSON.

Declare uma variável chamada xhr para criar um novo objeto XMLHttpRequest da seguinte forma no arquivo health_article.js: */


var xhr = new XMLHttpRequest();

/**Crie outra variável chamada url para definir a URL do arquivo JSON e buscá-la da seguinte forma: */

var url = './health_article.json';

/**Passo 4: Definição da URL e configuração da requisição
Agora, você precisa preparar uma requisição GET para a URL especificada, que você salvou em uma variável chamada url em modo assíncrono no arquivo health_article.js da seguinte forma: */

xhr.open('GET', url, true);

/**O método open configura uma requisição XHR com os seguintes parâmetros:

'GET': Especifica o método HTTP utilizado para a requisição (neste caso, uma requisição GET).
URL: Representa a URL de onde você irá buscar os dados.
True: Indica se a requisição é assíncrona (true) ou síncrona (false). Neste caso, está configurado como true para operação assíncrona, permitindo que outros scripts sejam executados enquanto a requisição é processada. */

/**Passo 5: Especificação do tipo de resposta
Neste passo, você precisa informar ao objeto XMLHttpRequest que a resposta esperada do servidor deve estar no formato JSON.

Para isso, você deve definir o tipo de resposta esperado como formato JSON no arquivo health_article.js da seguinte forma: */

xhr.responseType = 'json';

/**Passo 6: Tratando o evento 'onload'
Você precisa definir o que deve acontecer quando os dados forem carregados com sucesso usando xhr.onload = function() { ... } função.

Dentro dessa função, você precisa incluir: */

var articles = xhr.response.articles;
var articlesDiv = document.getElementById('articles');

/***var articles = xhr.response.articles; para recuperar o array de artigos da resposta JSON.
var articlesDiv = document.getElementById('articles'); para recuperar o elemento HTML com o ID 'articles' onde o conteúdo buscado será exibido.

 */

/**Passo 7: Iterando através dos artigos e construindo HTML
Agora, você precisa iterar os dados de saúde para buscar na página inicial usando loops. Para isso, você deve usar o método de array forEach da seguinte forma: */

articles.forEach(function(article) {
    var articleDiv = document.createElement('div');
    articleDiv.classList.add('article');

    var title = document.createElement('h2');
    title.textContent = article.title;

    var description = document.createElement('p');
    description.textContent = article.description;

    var waysHeader = document.createElement('h3');
    waysHeader.textContent = 'Formas de Alcançar:';

    var waysList = document.createElement('ul');
    article.ways_to_achieve.forEach(function(way) {
      var listItem = document.createElement('li');
      listItem.textContent = way;
      waysList.appendChild(listItem);
    });

    var benefitsHeader = document.createElement('h3');
    benefitsHeader.textContent = 'Benefícios:';

    var benefitsList = document.createElement('ul');
    article.benefits.forEach(function(benefit) {
      var listItem = document.createElement('li');
      listItem.textContent = benefit;
      benefitsList.appendChild(listItem);
    });

    articleDiv.appendChild(title);
    articleDiv.appendChild(description);
    articleDiv.appendChild(waysHeader);
    articleDiv.appendChild(waysList);
    articleDiv.appendChild(benefitsHeader);
    articleDiv.appendChild(benefitsList);

    articlesDiv.appendChild(articleDiv);
  });


  /**No método de array acima, seu código precisa:

Criar elementos HTML dinamicamente, por exemplo, <div>, <h2>, <p>, <h3>, <ul>, <li> para o título, descrição, formas de alcançar e benefícios de cada artigo usando o método createElement do DOM da seguinte forma: */

var articleDiv = document.createElement('div');

/**Preencher esses elementos HTML com o conteúdo correspondente dos dados JSON buscados da seguinte forma: */

articleDiv.classList.add('article');

/**Anexar esses elementos ao articlesDiv para exibir os detalhes de cada artigo na página da web da seguinte forma: */

articleDiv.appendChild(title);

/**Passo 8: Enviando a solicitação
Você precisa enviar o XMLHttpRequest para buscar os dados da URL especificada e incluir o código fornecido no final do arquivo JavaScript. */

xhr.send();

