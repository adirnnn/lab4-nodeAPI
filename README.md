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
```bash
npm install
```

### 2. Parte 1: Servidor Nativo (Depurado)
- **Comando:** `node servidor-corregido.js`
- **Puerto:** 3000
- **Endpoint principal:** `GET http://localhost:3000/api/student`

### 3. Parte 2: API Express (Videojuegos)
- **Comando:** `node api/index.js`
- **Puerto:** 3001
- **Endpoints disponibles:**
    - `GET /`: Información de la API.
    - `GET /api/games`: Listar todos los juegos.
    - `GET /api/games?genre=RPG`: Filtrar por género.
    - `GET /api/games/:id`: Obtener por ID.
    - `POST /api/games`: Crear juego (requiere JSON).
    - `PUT /api/games/:id`: Reemplazar juego.
    - `PATCH /api/games/:id`: Actualización parcial.
    - `DELETE /api/games/:id`: Eliminar juego.

## Guía para Pruebas en Postman
Para las capturas de pantalla, configurar los requests de la siguiente manera:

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
