const botao = document.getElementById("btnAdicionar");
const input = document.getElementById("inputTarefa");
const lista = document.getElementById("listaTarefas");
const mensagem = document.getElementById("mensagem");

botao.addEventListener("click", function(){

    const texto = input.value;

    if(texto === ""){
        mensagem.innerHTML = "Tarefa vazia!";
        mensagem.className = "text-danger fw-bold";
    }else{

        const li = document.createElement("li");
        li.innerText = texto;
        li.className = "list-group-item";

        lista.appendChild(li);

        input.value = "";

        mensagem.innerHTML = "Tarefa adicionada com success ✅!";
        mensagem.className = "text-success fw-bold";
    }

});