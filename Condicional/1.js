//1) if, else if, else
let nota = 75; 
// Declaramos uma variável chamada "nota". 
// Pode ser criada com "var" ou "let", mas "let" é mais recomendado.
if (nota >= 90) {  
  // if = "se". 
  // Se "if" (nota maior ou igual a 90) for verdadeira, ele será executado.
  console.log("Aprovado com excelência!"); 
} else if (nota >= 60) {  
  // else if = "senão, se".
  // Se "if" for falsa, ele tentará a segunda condição: "else if" (nota maior ou igual a 60), e for verdadeira, ele será executado.
  console.log("Aprovado!"); 
} else {  
  // else = "senão".
  // Se todas as condições anteriores forem falsas, "else" será executado.
  console.log("Reprovado!"); 
}
