// Seleciona o botão e o parágrafo
const botao = document.getElementById('alterarTexto');
const paragrafo = document.getElementById('paragrafo');

// Adiciona um event listener para o clique do botão
botao.addEventListener('click', function() {
    // Verifica no console se o evento foi disparado
    console.log("Botão clicado!");

    // Altera o texto do parágrafo
    paragrafo.textContent = 'O texto foi alterado com sucesso!';
});
