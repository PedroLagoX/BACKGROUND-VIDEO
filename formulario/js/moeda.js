// DOM

const real = document.querySelector('#real')
const botao = document.querySelector('#botao')
const resultado = document.querySelector('#resultado')

// Eventos

botao.addEventListener('click', calcular_moeda)

// funções

function calcular_moeda() {
    valor = Number(real.value)
    dolar = valor/5.41
    resultado.textContent = `O valor em dolar é Us$ ${dolar.toFixed(2)} `
}