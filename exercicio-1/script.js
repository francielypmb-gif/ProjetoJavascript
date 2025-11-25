// Função para retornar os números pares
function numerosPares(arr) {
    return arr.filter(num => num % 2 === 0);
}

// Gerar o array de números de 1 a 100
const numeros = Array.from({ length: 100 }, (_, index) => index + 1);

// Filtrar os números pares
const pares = numerosPares(numeros);

// Exibir o resultado no HTML
document.getElementById('resultado').textContent = 'Números pares de 1 a 100: ' + pares.join(', ');
