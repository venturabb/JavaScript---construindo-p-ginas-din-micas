import { criarItemLista } from "./criarItensLista.js";
import verSeListaEstaVazia from "./verSeListaEstaVazia.js";

// elementos do DOM que serão editados
const botaoAdicionar = document.getElementById("adicionar-item");
const listaDeCompras = document.getElementById("lista-de-compras");

botaoAdicionar.addEventListener("click", (evento) => {
  evento.preventDefault();
  const novoItemDaLista = criarItemLista();
  if (novoItemDaLista) {
    listaDeCompras.appendChild(novoItemDaLista);
    verSeListaEstaVazia(listaDeCompras);
  }
});

verSeListaEstaVazia(listaDeCompras);
