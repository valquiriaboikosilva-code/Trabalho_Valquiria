//CÓDIGO DO MODAL

let btnAjuda = document.querySelector(".botao-ajuda");
let btnFechar = document.querySelector(".botao-fechar");
let modal = document.querySelector(".modal-fundo");
btnAjuda.addEventListener("click", abreModal);
btnFechar.addEventListener("click", fechaModal);
function abreModal(){
modal.computedStyleMap.display = "block";
}

function fechaModal(){
modal.computedStyleMap.display = "none";
}
//TAMANHO DE FONTES
let tamanhoFonteAtual = 16;
const valorAdicionado = 2;
const valorSubtraido = 2;

let btnAumentaFonte = document.getElementByld("btnAumentaTexto");
let btnDiminuiFonte = document.getElementByld("btnDiminuiTexto");

btnAumentaFonte.addEventListener("click", aumentaFonte);
btnDiminuiFonte.addEventListener("click", diminuiFonte);

function aumentarFonte(){
    tamanhoFonteAtual = tamanhoFonteAtual + valorAdicionado;
    document.documentElement.style.fontSize = `${tamanhoFonteAtual}px`;
}
function diminuiFonte(){
    tamanhoFonteAtual = tamanhoFonteAtual - valorSubtraido;
    document.documentElement.style.fontSize = `${tamanhoFonteAtual}px`;
}

//LEITURA DE TELA
let lendo = false;
let btnLeitura = document.querySelector(".botao-leitura");
btnLeitura.addEventListener("click", lerEmVozAlta);
function lerEmVozAlta(){
    
}
