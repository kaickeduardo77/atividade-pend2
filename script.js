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
        li.className = "list-group-item d-flex justify-content-between";

        li.innerText = texto;

        const btnRemover = document.createElement("button");
        btnRemover.innerText = "Remover tarefa";
        btnRemover.className = "btn btn-danger btn-sm";

        btnRemover.addEventListener("click", function(){
            li.remove();
        });

        li.appendChild(btnRemover);

        lista.appendChild(li);

        input.value = "";

        mensagem.innerHTML = "Tarefa adicionada com success ✅!";
        mensagem.className = "text-success fw-bold";
    }

});