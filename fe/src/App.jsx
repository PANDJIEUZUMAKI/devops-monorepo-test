import React, { useState, useEffect } from 'react'

function App() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch('/api/users')
      .then(res => res.json())
      .then(data => {
        setUsers(data)
        setLoading(false)
      })
      .catch(err => {
        setError(err.message)
        setLoading(false)
      })
  }, [])

  return (
    <div style={{ 
      fontFamily: 'Arial, sans-serif', 
      maxWidth: '800px', 
      margin: '50px auto',
      padding: '20px',
      backgroundColor: '#f5f5f5',
      borderRadius: '8px'
    }}>
      <h1 style={{ color: '#333', textAlign: 'center' }}>
        DevOps Multi-Node Deployment
      </h1>
      <h2 style={{ color: '#666', textAlign: 'center' }}>
        Frontend Application
      </h2>
      
      <div style={{ 
        backgroundColor: 'white', 
        padding: '20px', 
        borderRadius: '5px',
        marginTop: '20px'
      }}>
        <h3>Users from Database:</h3>
        
        {loading && <p>Loading...</p>}
        {error && <p style={{ color: 'red' }}>Error: {error}</p>}
        
        {!loading && !error && (
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {users.map(user => (
              <li key={user.id} style={{ 
                padding: '10px', 
                margin: '5px 0',
                backgroundColor: '#e8f4f8',
                borderRadius: '4px'
              }}>
                <strong>{user.name}</strong> - {user.email}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div style={{ 
        marginTop: '30px', 
        padding: '15px',
        backgroundColor: '#d4edda',
        borderRadius: '5px',
        textAlign: 'center'
      }}>
        <p style={{ margin: 0 }}>
          ✅ Node: <strong>{window.location.hostname}</strong>
        </p>
        <p style={{ margin: '5px 0 0 0', fontSize: '12px', color: '#666' }}>
          This proves multi-node deployment is working!
        </p>
      </div>
    </div>
  )
}

export default App
