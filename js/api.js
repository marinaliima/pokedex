// js/api.js — Consumo modular por tipo elemental com Promise.all
async function carregarCardsPorTipo(tipo, idContainer) {
  const container = document.getElementById(idContainer);
  container.innerHTML = '<section class="loading">Invocando cartas elementais...</section>';
  try {
    const resTipo = await fetch(`https://pokeapi.co/api/v2/type/${tipo}`);
    if (!resTipo.ok) {
      throw new Error('Erro ao buscar o tipo');
    }
    const dadosTipo = await resTipo.json();
    const seisPrimeiros = dadosTipo.pokemon.slice(0, 6);

    // Dispara requisições paralelas para os 6 Pokémon da categoria
    const promessas = seisPrimeiros.map(async (item) => {
      const resDetalhes = await fetch(item.pokemon.url);
      if (!resDetalhes.ok) {
        throw new Error('Erro ao buscar o Pokémon');
      }
      return await resDetalhes.json();
    });
    const pokemons = await Promise.all(promessas);

    container.innerHTML = '';
    pokemons.forEach(p => {
      const img = p.sprites.other['official-artwork'].front_default;
      const altura = (p.height / 10).toFixed(1);
      const peso = (p.weight / 10).toFixed(1);
      const hp = p.stats[0].base_stat;
      const larguraHp = Math.min(hp, 100);
      const badges = p.types.map(t => `<p class="badge ${t.type.name}">${t.type.name}</p>`).join('');
      container.innerHTML += `
        <section class="tcg-card">
          <section class="card-header"><h3>#${p.id} ${p.name.toUpperCase()}</h3></section>
          <section class="card-img"><img src="${img}" alt="${p.name}"></section>
          <section class="card-types">${badges}</section>
          <p class="card-info"><strong>Alt:</strong> ${altura}m | <strong>Peso:</strong> ${peso}kg</p>
          <section class="card-hp">
            <p><strong>HP:</strong> ${hp}</p>
            <section class="hp-barra"><section class="hp-cheia" style="width: ${larguraHp}%"></section></section>
          </section>
        </section>`;
    });
  } catch (err) {
    container.innerHTML = '<section class="erro">Falha ao conectar com os servidores da PokéAPI.</section>';
  }
}
