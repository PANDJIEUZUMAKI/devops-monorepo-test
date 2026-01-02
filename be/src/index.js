import express from 'express'
import cors from 'cors'
import pg from 'pg'

const app = express()
const PORT = process.env.PORT || 3000

// Database connection
const pool = new pg.Pool({
  host: process.env.DB_HOST || 'db',
  port: process.env.DB_PORT || 5432,
  database: process.env.DB_NAME || 'devops_db',
  user: process.env.DB_USER || 'devops',
  password: process.env.DB_PASSWORD || 'devops123'
})

// Middleware
app.use(cors())
app.use(express.json())

// Health check
app.get('/health', (req, res) => {
  res.json({ 
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  })
})

// Get all users
app.get('/api/users', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM users ORDER BY id')
    res.json(result.rows)
  } catch (error) {
    console.error('Database error:', error)
    res.status(500).json({ 
      error: 'Database error',
      message: error.message 
    })
  }
})

// Root endpoint
app.get('/', (req, res) => {
  res.json({ 
    message: 'DevOps Backend API',
    version: '1.0.0',
    endpoints: {
      health: '/health',
      users: '/api/users'
    }
  })
})

// Start server
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Backend server running on port ${PORT}`)
})

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM signal received: closing HTTP server')
  pool.end()
  process.exit(0)
})
