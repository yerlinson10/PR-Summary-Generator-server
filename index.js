import express from 'express'
import cors from 'cors'
import axios from 'axios'
import 'dotenv/config'

const app = express()
const PORT = process.env.PORT || 3001

// Configuración CORS
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true
}))

app.use(express.json())

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'GitHub OAuth Server running' })
})

// Ruta para intercambiar código por token
app.post('/api/auth/github', async (req, res) => {
  const { code } = req.body

  if (!code) {
    return res.status(400).json({ error: 'Code is required' })
  }

  try {
    // Intercambiar código por token
    const tokenResponse = await axios.post(
      'https://github.com/login/oauth/access_token',
      {
        client_id: process.env.GITHUB_CLIENT_ID,
        client_secret: process.env.GITHUB_CLIENT_SECRET,
        code: code,
        redirect_uri: process.env.REDIRECT_URI || 'http://localhost:5173/callback'
      },
      {
        headers: {
          Accept: 'application/json'
        }
      }
    )

    const accessToken = tokenResponse.data.access_token
    const tokenScope = tokenResponse.data.scope

    if (!accessToken) {
      return res.status(400).json({ 
        error: 'Failed to get access token',
        details: tokenResponse.data
      })
    }

    console.log('✅ Token obtained with scopes:', tokenScope)

    // Obtener información del usuario
    const userResponse = await axios.get('https://api.github.com/user', {
      headers: {
        Authorization: `Bearer ${accessToken}`,
        Accept: 'application/vnd.github.v3+json'
      }
    })

    res.json({
      token: accessToken,
      user: userResponse.data,
      scope: tokenScope
    })
  } catch (error) {
    console.error('GitHub OAuth error:', error.response?.data || error.message)
    res.status(500).json({ 
      error: 'Authentication failed',
      details: error.response?.data?.error_description || error.message
    })
  }
})

app.listen(PORT, () => {
  console.log(`🚀 GitHub OAuth Server running on http://localhost:${PORT}`)
  console.log(`📝 Make sure to set GITHUB_CLIENT_ID and GITHUB_CLIENT_SECRET in .env`)
})
