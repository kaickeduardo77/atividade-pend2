const botao = document.getElementById("btnAdicionar");
const input = document.getElementById("itemInput");
const lista = document.getElementById("lista");

botao.addEventListener("click", function(){

    const valor = input.value;

    if(valor === ""){
        alert("Digite um item!");
        return;
    }

    const li = document.createElement("li");

    li.textContent = valor;

    lista.appendChild(li);

    input.value = "";
});