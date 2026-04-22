# SOLUCION.md - Parte 1: Depuración

### Error #1: Typo en Content-Type
**Ubicación:** Línea 15  
**Tipo de error:** HTTP  
**Qué estaba mal:** Se usó `application-json` con guion en lugar de la barra diagonal `/` estándar para el tipo MIME de JSON.  
**Cómo lo corregí:** `application-json` → `application/json`  
**Por qué funciona ahora:** El navegador y los clientes HTTP reconocen `application/json` como un formato válido para procesar el cuerpo de la respuesta como JSON.

### Error #2: Falta de `await` en operación asíncrona
**Ubicación:** Línea 22  
**Tipo de error:** Asincronía  
**Qué estaba mal:** Se llamó a `fs.readFile` (versión promesas) sin `await`, por lo que `texto` era una Promesa pendiente en lugar del contenido del archivo.  
**Cómo lo corregí:** `const texto = fs.readFile(...)` → `const texto = await fs.readFile(...)`  
**Por qué funciona ahora:** `await` pausa la ejecución hasta que el archivo se lea completamente, permitiendo acceder a los datos reales.

### Error #3: Doble serialización JSON
**Ubicación:** Línea 24  
**Tipo de error:** Lógica  
**Qué estaba mal:** Se aplicaba `JSON.stringify(texto)` a un string que ya estaba en formato JSON, resultando en un JSON mal formado (un string escapado).  
**Cómo lo corregí:** `res.end(JSON.stringify(texto))` → `res.end(texto)`  
**Por qué funciona ahora:** Al enviar el string directamente (que ya es JSON válido leído del archivo), el cliente recibe el objeto esperado.

### Error #4: Código de estado incorrecto para ruta no encontrada
**Ubicación:** Línea 28  
**Tipo de error:** HTTP  
**Qué estaba mal:** Se devolvía un código `200` (OK) para una ruta que no existe, lo cual es semánticamente incorrecto.  
**Cómo lo corregí:** `res.writeHead(200, ...)` → `res.writeHead(404, ...)`  
**Por qué funciona ahora:** El código `404` indica explícitamente al cliente que el recurso solicitado no fue encontrado.

### Error #5: Paréntesis faltante en `http.createServer`
**Ubicación:** Línea 30  
**Tipo de error:** Sintaxis  
**Qué estaba mal:** El bloque de la función flecha del servidor terminaba sin cerrar el paréntesis del método `createServer`.  
**Cómo lo corregí:** `}` → `})`  
**Por qué funciona ahora:** Cierra correctamente la llamada a la función, evitando errores de parseo de JavaScript.

### Error #6: Paréntesis faltante en `server.listen`
**Ubicación:** Línea 34  
**Tipo de error:** Sintaxis  
**Qué estaba mal:** Al igual que en el error anterior, faltaba el paréntesis de cierre para el método `.listen()`.  
**Cómo lo corregí:** `}` → `})`  
**Por qué funciona ahora:** Completa la sintaxis de la llamada al método para que el servidor pueda iniciar correctamente.
