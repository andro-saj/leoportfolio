/*No book_system.js, declare uma variável de array de livros vazia. */

let books = [];

/* Crie a função addBook para adicionar detalhes do livro no sistema de gerenciamento. Para isso, inclua o código fornecido abaixo após o código anterior. */

  function addBook() {
            const bookName = document.getElementById('bookName').value;
            const authorName = document.getElementById('authorName').value;
            const bookDescription = document.getElementById('bookDescription').value;
            const pagesNumber = parseInt(document.getElementById('pagesNumber').value);
            if (bookName && authorName && bookDescription && !isNaN(pagesNumber)) {
                const book = {
                    name: bookName,
                    authorName: authorName,
                    bookDescription: bookDescription,
                    pagesNumber: pagesNumber
                };
                books.push(book);
                showbooks();
                clearInputs();
            } else {
                alert('Por favor, preencha todos os campos corretamente.');
            }
        }


        /* Coleta de dados e validação: A função recupera os valores inseridos pelo usuário nos campos de entrada HTML para o nome do livro, nome do autor, descrição do livro e número de páginas. Ela usa document.getElementById('elementId').value para acessar esses valores. O código então verifica se todos os campos foram preenchidos (bookName, authorName, bookDescription) e garante que pagesNumber seja um número válido (usando !isNaN(pagesNumber)). Se algum campo estiver vazio ou se pagesNumber não for um número válido, um alerta solicita ao usuário que preencha todos os campos corretamente.

Criando um objeto livro: Após a validação bem-sucedida, a função cria um objeto livro contendo propriedades como name, authorName, bookDescription e pagesNumber, armazenando os dados inseridos pelo usuário. Este objeto livro é então adicionado ao array books, efetivamente incluindo o novo livro na coleção.

Exibir e limpar: Após adicionar o livro, a função showbooks() é chamada para atualizar a exibição com os detalhes do novo livro adicionado. Além disso, a função clearInputs() é invocada para redefinir todos os campos de entrada, proporcionando uma interface limpa para o usuário adicionar outro livro sem a necessidade de limpar manualmente as entradas anteriores.


 */

/* Passo 3: Definindo função para mostrar livros

Crie uma função showbooks para mostrar os detalhes dos livros no sistema de gerenciamento. Para isso, inclua o código fornecido no arquivo js após o código anterior.*/



function showbooks() {
    const booksDiv = books.map((book, index) => `<h1>Número do livro: ${index + 1}</h1>
        <p><strong>Nome do Livro: </strong>${book.name}</p>
        <p><strong>Nome do Autor:</strong> ${book.authorName}</p>
        <p><strong>Descrição do Livro:</strong> ${book.bookDescription}</p>
        <p><strong>Nº de Páginas:</strong> ${book.pagesNumber} página(s)</p>
        <button onclick="editbook(${index})">Editar</button>`
    );
    document.getElementById('books').innerHTML = booksDiv.join('');
}

/**A função map() itera sobre o array de livros, criando um novo array de elementos ou strings HTML com base nas informações do livro presentes em cada elemento do array.

Gerando informações do livro:

Para cada livro no array de livros, cria uma representação HTML estruturada.
Constrói uma string HTML que inclui:
Um cabeçalho exibindo o número do livro <h1>Número do livro: ${index + 1}</h1>.
Parágrafos <p> contendo detalhes sobre o livro, como nome, nome do autor, descrição do livro e o número de páginas.
Um botão para editar <button onclick="editbook(${index})">Editar</button> um livro específico. Este botão é configurado para chamar a função editbook(), passando o índice do livro como parâmetro.
O método join(‘’) é empregado para concatenar todos os elementos HTML gerados para cada livro em uma única string. Esta representação em string de elementos HTML permite que o conteúdo seja inserido como um único bloco de HTML.

A propriedade innerHTML do elemento HTML com o ID ‘books’ é então definida como a string HTML gerada (booksDiv). Esta ação substitui o conteúdo existente dentro do elemento ‘books’ pela nova estrutura HTML criada representando os livros. */

/**Adicione a função editbook para preencher os campos do formulário com os dados do livro selecionado: */

function editbook(index) {
    const book = books[index];
    document.getElementById('bookName').value = book.name;
    document.getElementById('authorName').value = book.authorName;
    document.getElementById('bookDescription').value = book.bookDescription;
    document.getElementById('pagesNumber').value = book.pagesNumber;
    books.splice(index, 1); // Remove a entrada antiga
    showbooks(); // Atualiza a lista
  }

  /**A função editbook permite que os usuários editem os detalhes de um livro preenchendo o formulário com seus dados existentes.
const book = books[index]; Busca o livro do array books usando o index fornecido.
Preencher Campos do Formulário:
Define o nome do livro no campo de entrada bookName.
Define o nome do autor no campo de entrada authorName.
Define a descrição do livro no campo de entrada bookDescription.
Define o número de páginas no campo de entrada pagesNumber.
books.splice(index, 1); Deleta o livro selecionado do array usando splice(index, 1) para evitar entradas duplicadas ao salvar as alterações.
Chama showbooks() para atualizar a lista de livros e refletir as mudanças. */

/**Passo 4: Definindo função para limpar livros */

/**Crie uma função clearInputs para limpar os detalhes do livro no sistema de gerenciamento. Para isso, inclua o código fornecido no arquivo book_system.js após o código anterior. */

 function clearInputs() {
            document.getElementById('bookName').value = '';
            document.getElementById('authorName').value = '';
            document.getElementById('bookDescription').value = '';
            document.getElementById('pagesNumber').value = '';
 }