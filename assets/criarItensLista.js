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
  const diaDaSemana = new Date().toLocaleDateString("pt-br", { weekday: "long" });
  const diaMesAno = new Date().toLocaleDateString("pt-br");
  const horario = new Date().toLocaleTimeString("pt-br", { hour: "2-digit", minute: "2-digit" });
  const dataPorExtenso = `${diaDaSemana} (${diaMesAno}) às ${horario}`;
  const dataEHoraDoNovoItem = document.createElement("p");
  dataEHoraDoNovoItem.classList.add("texto-data");
  dataEHoraDoNovoItem.innerText = dataPorExtenso;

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

  return novoItemLista;
}
