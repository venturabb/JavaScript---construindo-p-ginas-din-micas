//
const itemASerAdicionado = document.getElementById("input-item");
const botaoAdicionar = document.getElementById("adicionar-item");
const listaDeCompras = document.getElementById("lista-de-compras");
let contador = 0;

botaoAdicionar.addEventListener("click", (evento) => {
  evento.preventDefault();
  console.log(itemASerAdicionado.value);

  if (itemASerAdicionado.value === "") {
    alert("Campo não pode estar vazio!!!");
    return;
  }

  const novoItemLista = document.createElement("li");
  const containerNovoItemLista = document.createElement("div");
  containerNovoItemLista.classList.add("lista-item-container");
  const checkboxDoNovoItem = document.createElement("input");
  checkboxDoNovoItem.type = "checkbox";
  checkboxDoNovoItem.id = "checkbox-" + contador++;
  const nomeNovoItem = document.createElement("p");
  nomeNovoItem.innerText = itemASerAdicionado.value;

  containerNovoItemLista.appendChild(checkboxDoNovoItem);
  containerNovoItemLista.appendChild(nomeNovoItem);
  novoItemLista.appendChild(containerNovoItemLista);
  listaDeCompras.appendChild(novoItemLista);
});
