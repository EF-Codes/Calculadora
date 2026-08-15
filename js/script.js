
const display = document.getElementById('display')
// Mostra a tecla digitada na calculadora
function tecla(valor){
    display.value += valor /*Constante display*/ /*Operador de atribuicao, sinal de "=", vai servir para atribuir o valor*/
}
// Limpa o Display (Onde aparece os numeros na calculadora)
function ac() {
    display.value = ''
}
// Limpa a ultima entrada (Ultimo numero que digitou)
function ce() {
    display.value = display.value.substr(0, display.value.length - 1)
}
// Efetua o calculo e mostra o resultado na tela
function resultado(){
    display.value = eval(display.value)
    focus()
}
function focus(){
    display.focus()
}