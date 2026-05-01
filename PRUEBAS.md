# PRUEBAS.md - Evidencia de Funcionamiento

## Parte 1: Servidor Nativo (Depurado)
El servidor `servidor-corregido.js` fue probado y funciona correctamente.

**Prueba 1: Endpoint /api/student**
![Parte 1 - Estudiante](./screenshots/Part1Post.png)

---

## Parte 2: API Express (Videojuegos)
Se realizaron las siguientes pruebas a la API de videojuegos (`http://localhost:3001`):

### 1. Información de la API (GET /)
![Información API](./screenshots/GetAll.png)

### 2. Listar todos los juegos (GET /api/games)
![Listar Juegos](./screenshots/GetGames.png)

### 3. Obtener juego por ID (GET /api/games/:id)
![Obtener por ID](./screenshots/GetByID.png)

### 4. Crear nuevo juego (POST /api/games)
![Crear Juego](./screenshots/CreatePost.png)

### 5. Validación de campos (POST Error 400)
![Error de Validación](./screenshots/PostError.png)

### 6. Manejo de Rutas 404
![Ruta No Encontrada](./screenshots/404route.png)
