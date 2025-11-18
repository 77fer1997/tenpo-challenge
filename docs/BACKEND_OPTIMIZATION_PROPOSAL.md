# Propuestas de optimización de llamadas al backend

## Contexto

Si una api te trae miles de elementos la carga inicial sería lenta.
Alto Consumo de ancho de banda.

## Propuesta 1: Paginación basado en un cursor

### Problema

Cargar 2000 elementos de una vez es ineficiente. La mayoría de usuarios solo ven los primeros 50-100 elementos.

### Solución

**Backend API:**

GET /api/posts?cursor=abc123&limit=50
69

## Propuesta 2: Campos especificos

### Problema

El backend envía todos los campos cuando solo necesitamos algunos. Por ejemplo, si solo mostramos título y cuerpo, no necesitamos otros datos.

### Solución

**Backend API:**

GET /api/posts?fields=id,userId,title&limit=50

## Propuesta 3: Compresión HTTP (gzip/brotli)

### Problema que Resuelve

Los datos JSON se transfieren sin comprimir.

### Solución

Comprimirlos con gzip, configurarlo en el backend.

**Headers automáticos:**

http
Request Headers:
Accept-Encoding: gzip, deflate, br

Response Headers:
Content-Encoding: br
Content-Type: application/json

## Propuesta 4: Batch Requests

### Problema que Resuelve

Múltiples requests.

### Solución

**Sin Batch (3 requests):**

GET / api / posts / 1;
GET / api / posts / 2;
GET / api / posts / 3;

## Propuesta 5: HTTP-Only

Un almacenamiento de token que tu JavaScript NO puede tocar, solo el servidor.
Te protege contra ataques XSS y evita usar localStorage.

Esto permite que los tokens que guardan información sensible no se muestren en el navegador.
