function calcular() {
const qtd = Number(document.getElementById("qtd").value);
const horas = Number(document.getElementById("horas").value);
const kwh = Number(document.getElementById("kwh").value);


const watt_incand = 60;
const watt_led = 9;


const consumoInc = (qtd * watt_incand * horas * 30) / 1000;
const consumoLed = (qtd * watt_led * horas * 30) / 1000;


const custoInc = consumoInc * kwh;
const custoLed = consumoLed * kwh;


document.getElementById("resultado").innerHTML = `
<b>Consumo Mensal:</b><br>
Lâmpadas comuns: ${consumoInc.toFixed(2)} kWh (R$ ${custoInc.toFixed(2)})<br>
Lâmpadas LED: ${consumoLed.toFixed(2)} kWh (R$ ${custoLed.toFixed(2)})<br><br>
<b>Economia usando LED:</b><br>
${((custoInc - custoLed)).toFixed(2)} reais por mês!
Busque a economia sustentável!
`;
}