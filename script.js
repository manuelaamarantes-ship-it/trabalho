// Selecionando os elementos do HTML
const searchBtn = document.getElementById('searchBtn');
const pokemonInput = document.getElementById('pokemonInput');
const pokemonCard = document.getElementById('pokemonCard');
const errorMessage = document.getElementById('errorMessage');

const pokemonImage = document.getElementById('pokemonImage');
const pokemonName = document.getElementById('pokemonName');
const pokemonType = document.getElementById('pokemonType');
const pokemonWeight = document.getElementById('pokemonWeight');

// Adiciona um evento de clique no botão de busca
searchBtn.addEventListener('click', () => {
    // Pega o valor digitado, transforma em minúsculas e remove espaços extras
    const query = pokemonInput.value.toLowerCase().trim();
    if (query) {
        buscarPokemon(query);
    }
});

// Permite buscar apertando a tecla "Enter"
pokemonInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        searchBtn.click();
    }
});

// Função principal que se comunica com a API
async function buscarPokemon(pokemon) {
    try {
        // Esconde mensagens de erro e o card antes de iniciar uma nova busca
        errorMessage.classList.add('hidden');
        pokemonCard.classList.add('hidden');

        // Faz a requisição para a PokeAPI
        const resposta = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemon}`);
        
        // Se a resposta não for "ok", significa que o Pokémon não existe
        if (!resposta.ok) {
            throw new Error('Pokémon não encontrado');
        }

        // Converte a resposta em formato JSON
        const dados = await resposta.json();
        
        // Atualiza os dados no HTML com as informações recebidas
        pokemonImage.src = dados.sprites.other['official-artwork'].front_default || dados.sprites.front_default;
        pokemonName.textContent = `${dados.name} (#${dados.id})`;
        
        // Mapeia os tipos do Pokémon e junta com vírgula
        const tipos = dados.types.map(tipoInfo => tipoInfo.type.name).join(', ');
        pokemonType.textContent = tipos;
        
        // A API retorna o peso em hectogramas. Dividimos por 10 para ter em kg.
        pokemonWeight.textContent = (dados.weight / 10).toFixed(1);

        // Mostra o card na tela
        pokemonCard.classList.remove('hidden');

    } catch (erro) {
        // Caso ocorra algum erro (como digitar um nome errado), exibe a mensagem
        errorMessage.classList.remove('hidden');
    }
}
