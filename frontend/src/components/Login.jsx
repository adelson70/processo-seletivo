import { useState } from 'react'
import { useAuth } from './AuthContext'
import authService from '../services/authService'
import './Login.css'

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      // Validação simples
      if (!formData.email || !formData.password) {
        setError('Por favor, preencha todos os campos')
        return
      }

      // Usar o serviço de autenticação
      const response = await authService.login({
        email: formData.email,
        password: formData.password
      })

      const { user, token } = response.data

      // Salvar token no localStorage
      localStorage.setItem('token', token)

      // Fazer login no contexto
      login(user)

    } catch (error) {
      setError(error.message || 'Erro ao fazer login')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>Login</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">Email:</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Digite seu email"
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="password">Senha:</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Digite sua senha"
            />
          </div>

          {error && <div className="error-message">{error}</div>}

          <button type="submit" className="login-button" disabled={loading}>
            {loading ? 'Entrando...' : 'Entrar'}
          </button>
        </form>

        <div className="login-info">
          <p><strong>Credenciais para teste:</strong></p>
          <p>admin@teste.com / 123456</p>
        </div>
      </div>
    </div>
  )
}

export default Login
