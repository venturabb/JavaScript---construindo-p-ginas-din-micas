import { criarItemLista } from "./assets/criarItensLista.js";

// elementos do DOM que serão editados
const botaoAdicionar = document.getElementById("adicionar-item");
const listaDeCompras = document.getElementById("lista-de-compras");
const mensagemListaVazia = document.querySelector(".mensagem-lista-vazia");

function verSeListaEstaVazia() {
  const itensDaLista = listaDeCompras.querySelectorAll("li");
  console.log(itensDaLista);
  if (itensDaLista.length === 0) {
    mensagemListaVazia.style.display = "block";
  } else {
    mensagemListaVazia.style.display = "none";
  }
}

botaoAdicionar.addEventListener("click", (evento) => {
  evento.preventDefault();
  const novoItemDaLista = criarItemLista();
  listaDeCompras.appendChild(novoItemDaLista);
  verSeListaEstaVazia();
});
