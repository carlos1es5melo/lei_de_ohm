function calcularTensao(resistencia, corrente){
    return resistencia * corrente
}

function principal(){
    let resistencia = 10 // R
    let corrente = 2 // I
    let tensao = 0

    tensao = calcularTensao(resistencia, corrente)
    console.log(`A tensão é de ${tensao}`)

}

principal()