const URL_BASE = "/animais"
const main = document.querySelector("main");

async function carregarDados() {
    try {
        const resposta = await fetch(URL_BASE);

        if(!resposta.ok){
            throw new Error("Não foi possível carregar os dados!");
        }

        const dados = await resposta.json();
        console.table(dados);
        mostrarDados(dados);

    } catch (error) {
        console.error(error);
        alert(error);
    }

}

function mostrarDados(dados){

   let ul = document.createElement("ul");

   for (let i = 0; i < dados.length; i++) {
        const li = document.createElement("li");
        li.innerText = dados[i].nome;
    
        ul.appendChild(li);
   }
   main.appendChild(ul)

}

window.addEventListener("load", carregarDados);