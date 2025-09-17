import api from '../config/axios'

// Dados mocados de usuários para simulação
const MOCK_USERS = [
  {
    id: 1,
    email: 'admin@teste.com',
    password: '123456',
    name: 'Administrador',
  }
]

class AuthService {
  // Simulação de login com dados mocados
  async login(credentials) {
    try {
      // Simular delay de rede
      await new Promise(resolve => setTimeout(resolve, 1000))

      const { email, password } = credentials

      // Buscar usuário nos dados mocados
      const user = MOCK_USERS.find(
        u => u.email === email && u.password === password
      )

      if (!user) {
        throw new Error('Credenciais inválidas')
      }

      // Simular token JWT
      const token = `mock_token_${user.id}_${Date.now()}`

      // Retornar dados do usuário (sem a senha)
      const userData = {
        id: user.id,
        email: user.email,
        name: user.name,
        token: token
      }

      // Simular resposta da API
      return {
        data: {
          user: userData,
          token: token
        }
      }

    } catch (error) {
      throw error
    }
  }

  // Simulação de logout
  async logout() {
    try {
      // Simular delay de rede
      await new Promise(resolve => setTimeout(resolve, 500))
      
      // Limpar dados locais
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      
      return { data: { message: 'Logout realizado com sucesso' } }
    } catch (error) {
      throw error
    }
  }

  // Verificar se o token é válido (simulação)
  async validateToken(token) {
    try {
      // Simular delay de rede
      await new Promise(resolve => setTimeout(resolve, 500))
      
      // Simular validação de token
      if (token && token.startsWith('mock_token_')) {
        return { data: { valid: true } }
      }
      
      throw new Error('Token inválido')
    } catch (error) {
      throw error
    }
  }

  // Obter dados do usuário atual
  async getCurrentUser() {
    try {
      const token = localStorage.getItem('token')
      if (!token) {
        throw new Error('Token não encontrado')
      }

      // Simular delay de rede
      await new Promise(resolve => setTimeout(resolve, 500))

      const user = JSON.parse(localStorage.getItem('user') || '{}')
      return { data: { user } }
    } catch (error) {
      throw error
    }
  }
}

export default new AuthService()
