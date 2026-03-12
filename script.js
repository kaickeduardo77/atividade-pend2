
const botao = document.getElementById("btnAdicionar");
const input = document.getElementById("inputTarefa");
const lista = document.getElementById("listaTarefas");
const mensagem = document.getElementById("mensagem");

botao.addEventListener("click", function(){

    const texto = input.value;

    if(texto === ""){
        mensagem.innerHTML = "Nenhuma Tarefa!";
        mensagem.className = "text-danger";
    }else{

        const li = document.createElement("li");
        li.className = "list-group-item";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";

        const span = document.createElement("span");
        span.innerText = " " + texto;

        const btn = document.createElement("button");
        btn.innerText = "Remover";
        btn.className = "btn btn-danger btn-sm float-end";

        checkbox.addEventListener("change", function(){
            if(checkbox.checked){
                span.style.textDecoration = "line-through";
            }else{
                span.style.textDecoration = "none";
            }
        });

        btn.addEventListener("click", function(){
            li.remove();
        });

        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(btn);

        lista.appendChild(li);

        input.value = "";

        mensagem.innerHTML = "Tarefa adicionada SUCCESS ✅!";
        mensagem.className = "text-success";
    }

});