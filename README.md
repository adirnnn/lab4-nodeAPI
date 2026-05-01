# Laboratorio 4 - JavaScript & API REST

Este proyecto consiste en dos partes:
1. **Depuración de un servidor HTTP nativo:** Identificación y corrección de errores en un servidor Node.js sin frameworks.
2. **Creación de una API REST con Express:** Implementación de un CRUD completo para gestionar una colección de videojuegos.

## Estructura del Proyecto
- `servidor_malo.js`: Servidor original con errores.
- `servidor-corregido.js`: Servidor nativo después de la depuración.
- `SOLUCION.md`: Documentación detallada de los errores corregidos en la Parte 1.
- `api/index.js`: Implementación de la API REST usando Express (Parte 2).
- `datos.json`: Archivo de datos para el servidor nativo.

## Parte 2: API de Videojuegos
La API permite gestionar una lista de videojuegos con las siguientes propiedades:
- `id`: Identificador único (UUID).
- `title`: Título del juego.
- `genre`: Género.
- `platform`: Plataforma.
- `releaseYear`: Año de lanzamiento.
- `rating`: Calificación (0-10).

### Endpoints
- `GET /api/games`: Obtiene todos los juegos. Permite filtrar por género usando `?genre=RPG`.
- `GET /api/games/:id`: Obtiene un juego por su ID.
- `POST /api/games`: Crea un nuevo juego. Requiere todos los campos.
- `PUT /api/games/:id`: Reemplaza un juego existente.
- `PATCH /api/games/:id`: Actualiza parcialmente un juego.
- `DELETE /api/games/:id`: Elimina un juego.

## Cómo ejecutar

### 1. Instalación
Instala las dependencias necesarias antes de ejecutar cualquier servidor:
```bash
npm install
```

### 2. Ejecutar el servidor principal (API Express)
Para iniciar la API de videojuegos (Parte 2):
```bash
npm start
```
- **Puerto:** 3001
- **Endpoint principal:** `GET http://localhost:3001/`

### 3. Parte 1: Servidor Nativo (Depurado)
Si deseas ejecutar el servidor nativo de la primera parte:
```bash
node servidor-corregido.js
```
- **Puerto:** 3000
- **Endpoint principal:** `GET http://localhost:3000/api/student`

## Guía para Pruebas en Postman
1. **GET Listar:** `GET http://localhost:3001/api/games`
2. **GET Filtrar:** `GET http://localhost:3001/api/games?genre=RPG`
3. **POST Crear:** `POST http://localhost:3001/api/games`
   - Body -> raw -> JSON:
   ```json
   {
     "title": "Starfield",
     "genre": "RPG",
     "platform": "Xbox/PC",
     "releaseYear": 2023,
     "rating": 8.0
   }
   ```
4. **POST Error (400):** `POST http://localhost:3001/api/games` con body vacío `{}`.
5. **Ruta 404:** `GET http://localhost:3001/ruta-inexistente`


## Requisitos Técnicos
- Uso de **ES Modules** (`"type": "module"` en `package.json`).
- Generación de IDs con `crypto.randomUUID()`.
- Respuestas JSON consistentes con formato `{ ok: boolean, data/error: ... }`.
- Códigos de estado HTTP semánticos (200, 201, 400, 404, 500).
