// elementos do DOM que serão editados
const listaDeCompras = document.getElementById("lista-de-compras");
const itemASerAdicionado = document.getElementById("input-item");
const botaoAdicionar = document.getElementById("adicionar-item");
let contador = 0;

const mensagemListaVazia = document.querySelector(".mensagem-lista-vazia");

function verSeListaEstaVazia() {
  const itensDaLista = listaDeCompras.querySelectorAll("li");
  if (itensDaLista.length === 0) {
    mensagemListaVazia.style.display = "block";
  } else {
    mensagemListaVazia.style.display = "none";
  }
}

botaoAdicionar.addEventListener("click", (evento) => {
  evento.preventDefault();
  // console.log(itemASerAdicionado.value);

  if (itemASerAdicionado.value === "") {
    alert("Campo não pode estar vazio!!!");
    return;
  }

  /* estrutura da lista de compras é:
  <li>
    <div class="lista-item-container">
      <input type="checkbox" id="checkbox-[número]" />
      <p>[nome do item]</p>
    </div>
    <p class="texto-data">[data por extenso]</p>
  </li> */

  // componentes do item da lista de compras
  const novoItemLista = document.createElement("li");
  const containerNovoItemLista = document.createElement("div");
  containerNovoItemLista.classList.add("lista-item-container");
  const checkboxDoNovoItem = document.createElement("input");
  checkboxDoNovoItem.type = "checkbox";
  checkboxDoNovoItem.id = "checkbox-" + contador++;
  const nomeNovoItem = document.createElement("p");
  nomeNovoItem.innerText = itemASerAdicionado.value;

  // componentes da data por extenso
  const diaDaSemana = new Date().toLocaleDateString("pt-br", { weekday: "long" });
  const diaMesAno = new Date().toLocaleDateString("pt-br");
  const horario = new Date().toLocaleTimeString("pt-br", { hour: "2-digit", minute: "2-digit" });
  // console.log(diaDaSemana + " (" + diaMesAno + ") às " + horario);
  dataPorExtenso = `${diaDaSemana} (${diaMesAno}) às ${horario}`;
  const dataEHoraDoNovoItem = document.createElement("p");
  dataEHoraDoNovoItem.classList.add("texto-data");
  dataEHoraDoNovoItem.innerText = dataPorExtenso;
  // console.log(dataEHoraDoNovoItem);

  // risca texto se checkbox está selecionada
  checkboxDoNovoItem.addEventListener("click", () => {
    if (checkboxDoNovoItem.checked) {
      nomeNovoItem.style.textDecoration = "line-through";
    } else {
      nomeNovoItem.style.textDecoration = "none";
    }
  });

  // monta o novo item da lista no DOM
  containerNovoItemLista.appendChild(checkboxDoNovoItem);
  containerNovoItemLista.appendChild(nomeNovoItem);
  novoItemLista.appendChild(containerNovoItemLista);
  novoItemLista.appendChild(dataEHoraDoNovoItem);
  listaDeCompras.appendChild(novoItemLista);

  verSeListaEstaVazia();
});
