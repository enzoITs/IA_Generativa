function verificarEntrada(idade) {
    // Verifica SE a idade é maior ou igual a 18
    if (idade >= 18) {
      console.log('Entrada Liberada');
    } 
    // SENÃO (caso a idade seja menor que 18)
    else {
      console.log('Entrada Bloqueada');
    }
  }
  
  // Chamando a função para testar com o número 15
  verificarEntrada(15);