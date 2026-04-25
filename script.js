function sortear() {
  const quantidade = parseInt(document.getElementById("quantidade").value);
  const min = parseInt(document.getElementById("min").value);
  const max = parseInt(document.getElementById("max").value);
  const naoRepetir = document.getElementById("repetir").checked;

  let resultado = [];

  if (min >= max) {
    alert("O valor mínimo deve ser menor que o máximo.");
    return;
  }

  if (naoRepetir && quantidade > (max - min + 1)) {
    alert("Não é possível gerar essa quantidade sem repetir.");
    return;
  }

  while (resultado.length < quantidade) {
    let numero = Math.floor(Math.random() * (max - min + 1)) + min;

    if (naoRepetir) {
      if (!resultado.includes(numero)) {
        resultado.push(numero);
      }
    } else {
      resultado.push(numero);
    }
  }

  document.getElementById("resultado").innerText = resultado.join(", ");
}