function gerarDataPorExtenso() {
  const diaDaSemana = new Date().toLocaleDateString("pt-br", { weekday: "long" });
  const diaMesAno = new Date().toLocaleDateString("pt-br");
  const horario = new Date().toLocaleTimeString("pt-br", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
  const dataPorExtenso = `${diaDaSemana} (${diaMesAno}) às ${horario}`;

  return dataPorExtenso;
}

export default gerarDataPorExtenso;
