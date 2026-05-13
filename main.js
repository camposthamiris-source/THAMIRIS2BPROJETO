function parOuImpar(numero) {
    if (numero % 2 === 0) {
        return "par";
    } else { 
        return "Impar";
    }
}

const numero = parseInt(prompt("digite um numero:"))
const resultado = parOuImpar(numero);
alert('o numero ${numero} é ${resultado}. ');