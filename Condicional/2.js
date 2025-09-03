//switch
//Se você precisa fazer uma variável contra vários valores exatos, o switch deixa o código mais limpo que vários if/else if.
let dia = "quarta"; 
//Declaramos o nome da variavel e ser valor será o dia da semana escolhido
switch (dia) {
  case "segunda":
    console.log("Hoje é segunda-feira");
    break;

  case "terça":
    console.log("Hoje é terça-feira");
    break;

  case "quarta":
    console.log("Hoje é quarta-feira");
    break;

  case "quinta":
    console.log("Hoje é quinta-feira");
    break;

  case "sexta":
    console.log("Hoje é sexta-feira");
    break;

  case "sábado":
    console.log("Hoje é sábado");
    break;

  case "domingo":
    console.log("Hoje é domingo");
    break;

  default:
    console.log("Dia inválido");
    //caso todas as informações sejam falsas, default será executado. 
}
// O switch compara o valor, no caso o dia da semana com cada case.
// Caso a condição do case seja verdadeira, o código dentro dele será executado.
// Se for falsa, o switch passa para o próximo case até encontrar um verdadeiro ou chegar no default.
