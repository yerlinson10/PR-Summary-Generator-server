# PR Summary OAuth Server

Servidor backend para manejar el flujo OAuth de GitHub.

## 🚀 Setup

### 1. Instalar dependencias

```bash
cd server
npm install
```

### 2. Configurar variables de entorno

Copia `.env.example` a `.env`:

```bash
cp .env.example .env
```

Edita `.env` y agrega tus credenciales de GitHub OAuth App:

```env
GITHUB_CLIENT_ID=tu_client_id_aqui
GITHUB_CLIENT_SECRET=tu_client_secret_aqui
PORT=3001
CLIENT_URL=http://localhost:5173
```

### 3. Obtener credenciales de GitHub

1. Ve a: https://github.com/settings/developers
2. Click en "New OAuth App"
3. Configura:
   - **Application name**: PR Summary Generator
   - **Homepage URL**: `http://localhost:5173`
   - **Authorization callback URL**: `http://localhost:5173/callback`
4. Copia el **Client ID** y genera un **Client Secret**
5. Pégalos en tu archivo `.env`

### 4. Iniciar el servidor

```bash
npm start
```

O con auto-reload:

```bash
npm run dev
```

El servidor estará corriendo en: `http://localhost:3001`

## 📡 API Endpoints

### Health Check
```
GET /api/health
```

Respuesta:
```json
{
  "status": "ok",
  "message": "GitHub OAuth Server running"
}
```

### GitHub OAuth
```
POST /api/auth/github
```

Body:
```json
{
  "code": "github_oauth_code"
}
```

Respuesta exitosa:
```json
{
  "token": "gho_xxxxxxxxxxxx",
  "user": {
    "login": "username",
    "id": 12345,
    "avatar_url": "https://...",
    ...
  }
}
```

## 🔒 Seguridad

- El `CLIENT_SECRET` nunca se expone al cliente
- El servidor actúa como proxy seguro para el intercambio de código por token
- CORS configurado para permitir solo tu aplicación frontend

## 🛠️ Desarrollo

El servidor usa:
- **Express**: Framework web
- **Axios**: Cliente HTTP
- **CORS**: Manejo de CORS
- **dotenv**: Variables de entorno
- **nodemon**: Auto-reload en desarrollo

## 📝 Notas

- Asegúrate de que el puerto 3001 esté disponible
- En producción, usa HTTPS y configura las URLs correctamente
- No subas el archivo `.env` al repositorio
