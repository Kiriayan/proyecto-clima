# API del Clima

## Descripción
Esta API proporciona información sobre el clima de cualquier ciudad usando datos en tiempo real. Está construida con Node.js y Express, y permite realizar consultas vía endpoints REST para obtener datos meteorológicos como temperatura, humedad, estado del cielo y velocidad del viento.

---

## Componentes utilizados

- **Node.js**: Plataforma de ejecución para JavaScript en el servidor.  
- **Express**: Framework minimalista para crear servidores web y manejar rutas HTTP de forma sencilla.  
- **Axios**: Cliente HTTP para realizar solicitudes a la API externa de clima (por ejemplo, OpenWeatherMap).  
- **dotenv**: Permite cargar variables de entorno desde un archivo `.env` para mantener segura la API key.  

---

## Endpoints disponibles

### `GET /weather/:city`
Obtiene información meteorológica de la ciudad especificada.

**Parámetros:**
- `city` (string): Nombre de la ciudad de la que se desea obtener el clima.

**Ejemplo de solicitud:**
```http
GET /weather/London
