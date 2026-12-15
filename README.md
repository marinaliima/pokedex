# PokéCards TCG

Portal web com 6 páginas que mostra Pokémon como **cartas colecionáveis**, usando dados da [PokéAPI](https://pokeapi.co/).
Projeto Integrador Final - Curso Técnico em Desenvolvimento de Sistemas.

## Equipe

| Nome | Papel |
|---|---|
| Marina | Scrum Master / Líder Técnico |
| Laura | Product Owner / Documentador |
| Heloisa | Dev Frontend - Marcação e Estilos |
| Sophia | Dev Frontend - Marcação e Estilos |
| Rafaela | Dev Frontend - Integração e Lógica |
| Isabela | QA Tester / Code Reviewer |

## Estrutura de pastas

```
pokecards-portal/
├── index.html
├── equipe.html
├── pages/   (fogo.html, agua.html, terra.html, planta.html)
├── css/     (global.css, cards.css, temas.css)
├── js/      (api.js, fogo.js, agua.js, terra.js, planta.js)
├── img/     (logo.png, equipe/)
└── docs/    (wireframe)
```

## Requisitos funcionais (RF)

- **RF01:** cada página de elemento consulta o endpoint de tipos da PokéAPI e mostra pelo menos 6 cartas daquele tipo.
- **RF02:** enquanto as cartas carregam, o site mostra a mensagem "Invocando cartas elementais...".
- **RF03:** se a conexão com a API falhar, o site mostra uma mensagem de erro amigável.
- **RF04:** cada carta mostra nome, #ID, imagem oficial, tipos, altura, peso e barra de HP.
- **RF05:** o menu leva às 6 páginas a partir de qualquer página.
- **RF06:** a página da equipe mostra foto, nome, papel, atribuições e link do GitHub de cada integrante.

## Requisitos não funcionais (RNF)

- **RNF01:** a lista de cartas é responsiva: 3 colunas no desktop, 2 no tablet e 1 no celular (CSS Grid).
- **RNF02:** o código usa HTML5 semântico e organizado, e os estilos ficam separados em `global.css`, `cards.css` e `temas.css`.
- **RNF03:** o site não deve mostrar erros no console do navegador.
- **RNF04:** cada elemento tem uma paleta de cores própria (fogo, água, terra e planta).
- **RNF05:** as 6 cartas de cada página são buscadas ao mesmo tempo com `Promise.all`, para carregar mais rápido.

## Regras de negócio (RN)

- **RN01:** a API entrega altura em decímetros e peso em hectogramas, então o sistema divide por 10 para mostrar metros e quilogramas.
- **RN02:** o nome do Pokémon sempre aparece em MAIÚSCULO.
- **RN03:** cada página mostra exatamente 6 cartas.
- **RN04:** se o Pokémon não tiver imagem oficial, o site usa a imagem pequena (sprite) no lugar.

## Histórias de usuário (Kanban)

1. Como visitante, quero ver uma página inicial que explique o projeto, para entender o que é o portal.
2. Como visitante, quero um menu em todas as páginas, para navegar sem me perder.
3. Como visitante, quero ver cartas de Fogo, Água, Terra e Planta, para conhecer os Pokémon de cada elemento.
4. Como visitante, quero ver altura, peso e HP na carta, para comparar os Pokémon.
5. Como visitante, quero ver uma mensagem de carregando e de erro, para saber o que está acontecendo.
6. Como visitante, quero conhecer a equipe, para saber quem fez o site.
7. Como visitante de celular, quero que o site se ajuste à tela, para ler tudo com facilidade.

Link do quadro Kanban: _(colar aqui o link do GitHub Projects)_

## Cronograma interno

| Tarefa | Responsável | Horas | Data |
|---|---|---|---|
| Criar repositório, convidar equipe, regra da `main`, Kanban | Marina | 3 h | 08/12 |
| README com requisitos e cronograma | Laura | 5 h | 08/12 |
| Wireframe (home, página de elemento, carta) | Laura | 3 h | 09/12 |
| `index.html`, `equipe.html`, menu e rodapé | Heloisa | 4 h | 09/12 |
| `global.css`, `cards.css`, `temas.css` | Sophia | 6 h | 09/12 e 10/12 |
| `api.js` e os 4 arquivos de elemento (`fogo.js`...) | Isabela | 6 h | 09/12 e 10/12 |
| 4 páginas de elementos (`pages/`) | Heloisa | 3 h | 10/12 |
| Revisar Pull Requests e testar | Rafaela | 4 h | 10/12 |
| Fotos da equipe e ajustes finais | Todas | 1 h cada | 10/12 |

## Descrição da página inicial (index.html)

De cima para baixo, a página tem:

1. **Menu** com o logo e os links Início, Fogo, Água, Terra, Planta e Equipe.
2. **Topo** com o título "PokéCards TCG" e a frase "O portal elemental de cartas colecionáveis", sobre um fundo em degradê amarelo e vermelho.
3. **Sobre o projeto**: texto explicando o que é o portal.
4. **O que é a PokéAPI?**: texto explicando que é uma API REST pública, em JSON, sem chave e com CORS liberado.
5. **Tecnologias usadas**: HTML5, CSS3, JavaScript e GitHub, cada uma com uma linha de explicação.
6. **Escolha um elemento**: 4 botões coloridos (Fogo, Água, Terra e Planta) que levam às páginas dos elementos.
7. **Rodapé** escuro com o nome do projeto.

## Como rodar

Abra o `index.html` no navegador (ou use a extensão Live Server do VS Code). É preciso internet para as cartas carregarem.

## Fluxo no GitHub

Ninguém commita na `main`. Cada pessoa cria uma branch com seu nome, faz commits e abre um Pull Request revisado por outro integrante antes do merge.
