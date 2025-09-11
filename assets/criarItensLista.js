import gerarDataPorExtenso from "./gerarDataPorExtenso.js";

const itemASerAdicionado = document.getElementById("input-item");
let contador = 0;

export function criarItemLista() {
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
  const dataEHoraDoNovoItem = document.createElement("p");
  dataEHoraDoNovoItem.classList.add("texto-data");
  const dataPorExtenso = gerarDataPorExtenso();
  dataEHoraDoNovoItem.innerText = dataPorExtenso;

  // risca texto se checkbox está selecionada
  checkboxDoNovoItem.addEventListener("click", () => {
    if (checkboxDoNovoItem.checked) {
      nomeNovoItem.style.textDecoration = "line-through";
      // atualiza data e hora
      dataEHoraDoNovoItem.classList.remove("texto-data");
      dataEHoraDoNovoItem.classList.add("texto-data");
      const dataPorExtenso = gerarDataPorExtenso();
      dataEHoraDoNovoItem.innerText = dataPorExtenso;
    } else {
      // reverte data e hora para horário original
      nomeNovoItem.style.textDecoration = "none";
      dataEHoraDoNovoItem.innerText = dataPorExtenso;
    }
  });

  // monta o novo item da lista no DOM
  containerNovoItemLista.appendChild(checkboxDoNovoItem);
  containerNovoItemLista.appendChild(nomeNovoItem);
  novoItemLista.appendChild(containerNovoItemLista);
  novoItemLista.appendChild(dataEHoraDoNovoItem);

  return novoItemLista;
}
