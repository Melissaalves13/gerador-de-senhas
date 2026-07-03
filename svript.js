const senha = document.getElementById("senha");
const gerar = document.getElementById("gerar");
const copiar = document.getElementById("copiar");

const tamanho = document.getElementById("tamanho");
const valorTamanho = document.getElementById("valorTamanho");

const maiusculas = document.getElementById("maiusculas");
const minusculas = document.getElementById("minusculas");
const numeros = document.getElementById("numeros");
const simbolos = document.getElementById("simbolos");

valorTamanho.textContent = tamanho.value;

tamanho.addEventListener("input",()=>{
    valorTamanho.textContent=tamanho.value;
});

function gerarSenha(){

    let caracteres="";

    if(maiusculas.checked)
        caracteres+="ABCDEFGHIJKLMNOPQRSTUVWXYZ";

    if(minusculas.checked)
        caracteres+="abcdefghijklmnopqrstuvwxyz";

    if(numeros.checked)
        caracteres+="0123456789";

    if(simbolos.checked)
        caracteres+="!@#$%&*()_+-=[]{}<>?/";

    if(caracteres===""){
        alert("Selecione pelo menos uma opção.");
        return;
    }

    let novaSenha="";

    const array = new Uint32Array(Number(tamanho.value));
    crypto.getRandomValues(array);

    for(let i=0;i<tamanho.value;i++){
        novaSenha += caracteres[array[i] % caracteres.length];
    }

    senha.value=novaSenha;
}

gerar.addEventListener("click",gerarSenha);

copiar.addEventListener("click",()=>{

    if(senha.value==="") return;

    navigator.clipboard.writeText(senha.value);

    copiar.textContent="Copiado!";

    setTimeout(()=>{
        copiar.textContent="Copiar";
    },1500);

});

gerarSenha();