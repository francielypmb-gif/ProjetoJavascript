document.getElementById('contarVogais').addEventListener('click', function() {
    // Pega o valor digitado na caixa de texto
    const texto = document.getElementById('texto').value;

    // Chama a função para contar as vogais
    const numeroDeVogais = contarVogais(texto);

    // Exibe o número de vogais no parágrafo
    document.getElementById('resultadoVogais').textContent = 'Número de vogais: ' + numeroDeVogais;
});

// Função para contar as vogais na string
function contarVogais(str) {
    // Usando uma expressão regular para encontrar todas as vogais (tanto maiúsculas quanto minúsculas)
    const matches = str.match(/[aeiouAEIOU]/g); 

    // Se houver vogais, retorna o número de vogais, senão retorna 0
    return matches ? matches.length : 0;
}
