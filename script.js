function calcularIMC(event) {
	event.preventDefault();
	var peso = parseFloat(document.getElementById("peso").value);

	var altura = parseFloat(document.getElementById("altura").value);

	var imc = peso / (altura * altura);

	document.getElementById("resultado").innerText = "Seu IMC é: " + imc.toFixed(2);
	if (imc < 18.5) {
		document.getElementById("classificacao").innerText = "Classificação: Abaixo do peso";
		document.getElementById("classificacao").style.color = "#ff5733";
	} else if (imc < 25) {
		document.getElementById("classificacao").innerText = "Classificação: Peso normal";
		document.getElementById("classificacao").style.color = "#28a745";
	} else if (imc < 30) {
		document.getElementById("classificacao").innerText = "Classificação: Sobrepeso";
		document.getElementById("classificacao").style.color = "#ffcc00";
	} else {
		document.getElementById("classificacao").innerText = "Classificação: Obesidade";
		document.getElementById("classificacao").style.color = "#dc3545";
	}
}
