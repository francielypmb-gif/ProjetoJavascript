document.getElementById('buscarDados').addEventListener('click', function() {
    // Usando o método fetch para buscar dados da API
    fetch('https://jsonplaceholder.typicode.com/users')
        .then(response => response.json())  // Converte a resposta para JSON
        .then(data => {
            // Exibe os dados no console de forma legível
            console.log(JSON.stringify(data, null, 2));  // Exibe os dados formatados como JSON
            mostrarDadosNaPagina(data);  // Exibe os dados na página
        })
        .catch(error => console.error('Erro ao buscar dados:', error)); // Em caso de erro
});

// Função para mostrar os dados na página
function mostrarDadosNaPagina(data) {
    const resultadoApi = document.getElementById('resultadoApi');
    
    // Limpar qualquer conteúdo anterior
    resultadoApi.innerHTML = '';

    // Criar uma lista (ul) para exibir os dados
    const ul = document.createElement('ul');
    
    data.forEach(usuario => {
        const li = document.createElement('li');
        li.textContent = `Nome: ${usuario.name}, Email: ${usuario.email}`;
        ul.appendChild(li);
    });

    // Adicionar a lista ao elemento resultadoApi
    resultadoApi.appendChild(ul);
}
