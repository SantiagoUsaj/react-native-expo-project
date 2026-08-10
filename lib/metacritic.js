export function getLatestGames() {
  return fetch("https://www.freetogame.com/api/games")
    .then((response) => response.json())
    .then((games) => games.slice(0, 20));
}

export function getGameDetails(id) {
  return fetch("https://www.freetogame.com/api/games")
    .then((response) => response.json())
    .then((game) => game.find((g) => g.id === parseInt(id)));
}
