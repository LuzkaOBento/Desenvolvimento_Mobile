
async function getPokemon(nameOrId: string) {
    try {
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${nameOrId.toLowerCase()}`);
        
        if (!response.ok) {
            console.log("❌ Pokémon não encontrado!");
            return;
        }

        const data: any = await response.json();

        // Tratando os dados
        const name = data.name.charAt(0).toUpperCase() + data.name.slice(1);
        const height = data.height / 10; // converte para metros
        const weight = data.weight / 10; // converte para kg
        const types = data.types.map((t: any) => t.type.name).join(' / ');

        console.log(`${name} – ${height} m – ${weight} kg – ${types}`);

    } catch (error) {
        console.log("⚠️ Erro de rede. Tente novamente.");
    }
}

// Pega o argumento do terminal
const pokemonInput = process.argv[2];

if (!pokemonInput) {
    console.log("Digite o nome de um Pokémon: npx ts-node pokedex.ts pikachu");
} else {
    getPokemon(pokemonInput);
}