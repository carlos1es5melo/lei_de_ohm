function calcularTensao(resistencia, corrente){
    return resistencia * corrente
}

let resposta = document.getElementById('resposta')
let calcular = document.getElementById('calcular')

calcular.addEventListener('click', ()=> {
    let resistencia = Number(document.getElementById('resistencia').value)
    let corrente = Number(document.getElementById('corrente').value)
    let tensao = 0
    
    tensao = calcularTensao(resistencia, corrente)
    console.log(`A tensão é de ${tensao}`)
    resposta.innerHTML = ''
    resposta.innerHTML += `A tensão é de ${tensao}`
})