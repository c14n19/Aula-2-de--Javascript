function calcularMedia(){
    //Cria uma referência aos elementos da página
    var inNome =document.getElementById("inNome");
    var inNota1 =document.getElementById("inNota1");
    var inNota2 =document.getElementById("inNota2");
    var inNota3 =document.getElementById("inNota3");
    var outMedia =document.getElementById("outMedia");
    var outSituacao =document.getElementById("outSituacao");

    //Obtém os conteúdos dos campos de edição da página
    var nome =inNome.value;
    var nota1 =  Number(inNota1.value);
    var nota2 = Number(inNota2.value);
    var nota3 = Number(inNota3.value);

    //Calculo da média das notas
    var media = (nota1 + nota2 + nota3)/3;
    //apresente a média (altera o conteúdo)
    outMedia.textContent = "Média das Notas: " +media.toFixed(1);
    //Criar condição
    if(media >=5){
        outSituacao.textContent="Parabéns!" +nome+ "!,Você está aprovado(a)";
        outSituacao.style.color="blue";
    }else{
        outSituacao.textContent= "Ops" +nome+ "Infelizmente está Reprovado(a)";
        outSituacao.style.color="red";
    }
}
//Criar uma referência ao elemento BtResultado (Botão)
var BtResultado =document.getElementById("btResultado");
//registra um evento associado ao botão, para carregar a função
BtResultado.addEventListener("click", calcularMedia);