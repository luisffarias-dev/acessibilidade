//Variaveis Globais
let corpoDaPagina = document.querySelector('body')
let aumentarTexto= document.getElementById('aumentar-texto')
let diminuirTexto= document.getElementById('diminuir-texto')
let fontSize=100

function aumentar() {
    // quantidade que sera aumentada ou diminuida
    let qntAumentarDiminuir= 10
    fontSize = fontSize + qntAumentarDiminuir
    corpoDaPagina.style.fontSize= fontSize + '%'
    console.log(fontSize);
    
}

function diminuir() {
    // quantidade que sera aumentada ou diminuida
    let qntAumentarDiminuir= 10
    fontSize = fontSize - qntAumentarDiminuir
    corpoDaPagina.style.fontSize= fontSize + '%'
    console.log(fontSize);
}


function resetar(){
    fontSize=100
    corpoDaPagina.style.fontSize= fontSize + '%'
    console.log(fontSize);
    if (document.body.classList.toggle('preto-e-branco') = true){
       document.body.classList.toggle('preto-e-branco') 
    }
    else if (document.body.classList.toggle('alto-contraste')=true){
        document.body.classList.toggle('alto-contraste')
    }
  
}

function pretoeBranco(){
    document.body.classList.toggle('preto-e-branco')
}

function contraste(){
    document.body.classList.toggle('alto-contraste')
}


function escutar(){

}