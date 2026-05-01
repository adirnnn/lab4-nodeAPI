import express from 'express';
import crypto from 'crypto';

const app = express();
const PORT = process.env.PORT || 3001;

// middleware
app.use(express.json());

// initial data
let games = [
  {
    id: crypto.randomUUID(),
    title: "The Legend of Zelda: Breath of the Wild",
    genre: "Adventure",
    platform: "Nintendo Switch",
    releaseYear: 2017,
    rating: 9.8
  },
  {
    id: crypto.randomUUID(),
    title: "Elden Ring",
    genre: "RPG",
    platform: "Multiplatform",
    releaseYear: 2022,
    rating: 9.6
  },
  {
    id: crypto.randomUUID(),
    title: "Cyberpunk 2077",
    genre: "RPG",
    platform: "Multiplatform",
    releaseYear: 2020,
    rating: 8.5
  },
  {
    id: crypto.randomUUID(),
    title: "Hades",
    genre: "Roguelike",
    platform: "Multiplatform",
    releaseYear: 2020,
    rating: 9.3
  }
];

// helper
const sendResponse = (res, status, ok, dataOrError) => {
  const response = { ok };
  if (ok) {
    response.data = dataOrError;
  } else {
    response.error = dataOrError;
  }
  return res.status(status).json(response);
};

// ruta informacion
app.get('/', (req, res) => {
  sendResponse(res, 200, true, {
    mensaje: "Bienvenido a la API de Videojuegos",
    version: "1.0.0",
    endpoints: [
      "GET /api/games",
      "GET /api/games/:id",
      "POST /api/games",
      "PUT /api/games/:id",
      "PATCH /api/games/:id",
      "DELETE /api/games/:id"
    ]
  });
});

// GET /api/games
app.get('/api/games', (req, res) => {
  const { genre } = req.query;
  let filteredGames = games;

  if (genre) {
    filteredGames = games.filter(g => g.genre.toLowerCase() === genre.toLowerCase());
  }

  sendResponse(res, 200, true, filteredGames);
});

// GET /api/games/:id
app.get('/api/games/:id', (req, res) => {
  const { id } = req.params;
  const game = games.find(g => g.id === id);

  if (!game) {
    return sendResponse(res, 404, false, "Juego no encontrado");
  }

  sendResponse(res, 200, true, game);
});

// POST /api/games
app.post('/api/games', (req, res) => {
  const { title, genre, platform, releaseYear, rating } = req.body;

  // validation
  if (!title || !genre || !platform || !releaseYear || rating === undefined) {
    return sendResponse(res, 400, false, "Faltan campos obligatorios: title, genre, platform, releaseYear, rating");
  }

  const newGame = {
    id: crypto.randomUUID(),
    title,
    genre,
    platform,
    releaseYear,
    rating
  };

  games.push(newGame);
  sendResponse(res, 201, true, newGame);
});

// PUT /api/games/:id
app.put('/api/games/:id', (req, res) => {
  const { id } = req.params;
  const { title, genre, platform, releaseYear, rating } = req.body;

  const index = games.findIndex(g => g.id === id);
  if (index === -1) {
    return sendResponse(res, 404, false, "Juego no encontrado");
  }

  if (!title || !genre || !platform || !releaseYear || rating === undefined) {
    return sendResponse(res, 400, false, "Faltan campos obligatorios para reemplazo total");
  }

  games[index] = { id, title, genre, platform, releaseYear, rating };
  sendResponse(res, 200, true, games[index]);
});

// PATCH /api/games/:id
app.patch('/api/games/:id', (req, res) => {
  const { id } = req.params;
  const index = games.findIndex(g => g.id === id);

  if (index === -1) {
    return sendResponse(res, 404, false, "Juego no encontrado");
  }

  const updatedGame = { ...games[index], ...req.body };
  updatedGame.id = id;

  games[index] = updatedGame;
  sendResponse(res, 200, true, updatedGame);
});

// DELETE /api/games/:id
app.delete('/api/games/:id', (req, res) => {
  const { id } = req.params;
  const index = games.findIndex(g => g.id === id);

  if (index === -1) {
    return sendResponse(res, 404, false, "Juego no encontrado");
  }

  const deletedGame = games.splice(index, 1);
  sendResponse(res, 200, true, deletedGame[0]);
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    ok: false,
    error: "Ruta no encontrada",
    ruta: req.originalUrl,
    metodo: req.method,
    sugerencia: "Visita /api/games para ver los juegos disponibles"
  });
});

app.listen(PORT, () => {
  console.log(`API de Juegos corriendo en http://localhost:${PORT}`);
});
