const taskInput = document.getElementById("taskInput");
/**Esta linha recupera o elemento HTML com o ID "taskInput" do documento, atribuindo-o à variável constante taskInput. Isso permite o acesso ao campo de entrada onde os usuários podem inserir novas tarefas usando JavaScript na aplicação Todo List. */

const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const clearCompletedBtn = document.getElementById("clearCompletedBtn");

/**Nas linhas de código acima, document.getElementById() é usado para recuperar elementos específicos do documento HTML pelos seus IDs únicos, como:

addTaskBtn recupera o elemento do botão responsável por adicionar tarefas.
taskList recupera o elemento da lista não ordenada onde as tarefas são exibidas.
clearCompletedBtn acessa o botão usado para limpar tarefas concluídas. */

/**Declare um array vazio com uma variável chamada tasks. */
let tasks = [];

function addTask() {
            const taskText = taskInput.value.trim();
            if (taskText !== "") {
                tasks.push({ text: taskText});
                taskInput.value = "";
                displayTasks();
            }
        }

/**O código acima inclui:
A variável taskText para recuperar o valor inserido no elemento HTML taskInput pelo usuário, removendo quaisquer espaços em branco no final.
Uma declaração condicional que usa um bloco if para verificar se o taskText não é uma string vazia; se não for, cria um novo objeto de tarefa com o texto inserido.
Adição deste novo objeto de tarefa usando o método push do array à array de tarefas, representando a Lista de Tarefas.
Reinicialização do valor do campo taskInput para uma string vazia após adicionar a tarefa, limpando a entrada para a próxima tarefa.
Chamada da função displayTasks para exibir as tarefas de todo inseridas, que você criará na próxima etapa. */

function displayTasks() {
            taskList.innerHTML = "";
            tasks.forEach((task, index) => {
                const li = document.createElement("li");
                li.innerHTML = `<input type="checkbox" id="task-${index}" ${task.completed ? "checked" : ""}>
                    <label for="task-${index}">${task.text}</label>`;
                li.querySelector("input").addEventListener("change", () => toggleTask(index));
                taskList.appendChild(li);
            });
        } 
        
/**O código acima inclui o seguinte:
taskList.innerHTML = ""; para limpar o conteúdo existente dentro do elemento taskList definindo seu innerHTML como uma string vazia.

tasks.forEach itera através do array tasks usando forEach, criando um item de lista <li> para cada tarefa.

Ele constrói o conteúdo HTML para cada tarefa atribuindo-o a li.innerHTML, que inclui uma caixa de seleção, um rótulo exibindo o texto da tarefa e IDs correspondentes.

Em seguida, com a ajuda de li.querySelector, ele configura um listener de evento para cada caixa de seleção dentro do elemento da lista de tarefas <li>. Quando o estado da caixa de seleção muda, ele aciona a função toggleTask(), que você criará na próxima etapa.

Em seguida, anexa o item de lista recém-criado contendo os detalhes da tarefa na interface da Lista de Tarefas usando o método appendChild.

 */        
        function toggleTask(index) {
            tasks[index].completed = !tasks[index].completed;
            displayTasks();
        }

        
        /**Esta função toggleTask alterna o status de conclusão de uma tarefa específica no array tasks com base no índice fornecido.

Ela ajuda selecionando a caixa de seleção independentemente. Se selecionada, marcará aquela tarefa específica como concluída.

Para isso, você precisa chamar mais uma função chamada clearCompletedTasks. */


    function clearCompletedTasks() {
            tasks = tasks.filter(task => !task.completed);
            displayTasks();
        }
        

  /**No código acima, o método filter filtra o array de tarefas, que contém a lista de tarefas inseridas pelos usuários.

tasks.filter(task => !task.completed); filtra o array de tarefas para recuperar apenas as tarefas que não estão marcadas como concluídas (task.completed é falso), retornando um novo array excluindo as tarefas concluídas.

 */

/**Execute addEventListener para os botões addTask e clearCompletedTasks para ouvir cliques após clicar nos botões Adicionar Tarefa e Limpar Concluídas. */
        addTaskBtn.addEventListener("click", addTask);
clearCompletedBtn.addEventListener("click", clearCompletedTasks);

/**A função chama a função displayTasks para mostrar a tarefa de todo inserida após clicar no botão Adicionar Tarefa.

 */
 displayTasks();