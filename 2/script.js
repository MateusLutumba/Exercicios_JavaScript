//função que é chamada quando é clicado o botão
function adicionarTarefa(){
    //guardando o valor que é digitado na caixa de texto
    let inputTarefa = document.querySelector("#inputTarefa");
    let tarefa = inputTarefa.value;

    //adicionando elementos no html e listar as tarefas
    let listaTarefa = document.querySelector("#listaTarefa");
    let novaTarefa = document.createElement("li");
    novaTarefa.textContent = tarefa;
    listaTarefa.appendChild(novaTarefa)

    //exibir mensagem de de sucesso ao adicionar uma tarefa
    let mensagem = document.querySelector("#mensagem");
    mensagem.textContent = "A tarefa " + tarefa + " foi adicionada com sucesso!";

    //limpa a caixa de texto depois de adicionar uma tarefa
    inputTarefa.value = "";
}