# Constelações – Jogo da Memória

Jogo da memória com tema de céu noturno, desenvolvido para o **Projeto Integrado** do curso de **Jogos Digitais** (Anhanguera).

Feito apenas com **HTML5, CSS3 e JavaScript puro**, sem frameworks nem bibliotecas externas. Todas as cartas são desenhos em SVG feitos no próprio código.

## Como jogar

1. Abra o arquivo `index.html` no navegador (basta dar dois cliques).
2. Clique em duas cartas para virá-las.
3. Se forem iguais, o par fica revelado. Se forem diferentes, as cartas voltam ao verso.
4. Encontre os 8 pares de astros com o menor número de jogadas possível.

O botão **Embaralhar** inicia uma nova partida. O recorde (menor número de jogadas) fica salvo no navegador.

## Recursos

- 8 pares de astros: Sol, Lua, Saturno, Cometa, Estrela, Foguete, Planeta e Galáxia
- Virada de carta em 3D, animação ao embaralhar, brilho no acerto e tremida no erro
- Contador de jogadas, cronômetro e recorde (`localStorage`)
- Embaralhamento pelo algoritmo de Fisher–Yates
- Layout responsivo e acessível (botões com `aria-label` e respeito a `prefers-reduced-motion`)

## Estrutura

| Arquivo | Função |
| --- | --- |
| `index.html` | Estrutura da página |
| `style.css` | Aparência e animações |
| `script.js` | Lógica do jogo |
| `prints/` | Capturas de tela do jogo em funcionamento |

## Capturas de tela

| Tela inicial | Partida em andamento | Fim de jogo |
| --- | --- | --- |
| ![Tela inicial](prints/tela1-inicio.png) | ![Partida em andamento](prints/tela2-partida.png) | ![Fim de jogo](prints/tela3-vitoria.png) |

## Autor

Lorenzo Tatsch Carvalho de Oliveira – Porto Alegre, 2026.
