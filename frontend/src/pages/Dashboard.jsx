import { useState } from 'react'
import Maintenance from '../components/Maintenance'
import './Dashboard.css'

const Dashboard = ({ user, onLogout }) => {
  const [activeTab, setActiveTab] = useState('home')

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return (
          <div className="tab-content">
            <h3>Bem-vindo ao Dashboard!</h3>
            <p>Olá, {user.name}! Você está logado com sucesso.</p>
            <div className="welcome-cards">
              <div className="card">
                <h4>📊 Estatísticas</h4>
                <p>Visualize suas métricas e dados importantes.</p>
              </div>
              <div className="card">
                <h4>⚙️ Configurações</h4>
                <p>Gerencie suas preferências e configurações.</p>
              </div>
              <div className="card">
                <h4>📝 Relatórios</h4>
                <p>Acesse seus relatórios e documentos.</p>
              </div>
            </div>
          </div>
        )
      case 'profile':
        return (
          <div className="tab-content">
            <h3>Perfil do Usuário</h3>
            <div className="profile-info">
              <div className="profile-item">
                <strong>Nome:</strong> {user.name}
              </div>
              <div className="profile-item">
                <strong>Email:</strong> {user.email}
              </div>
              <div className="profile-item">
                <strong>Status:</strong> Ativo
              </div>
            </div>
          </div>
        )
      case 'settings':
        return (
          <div className="tab-content">
            <h3>Configurações</h3>
            <p>Aqui você pode configurar suas preferências.</p>
            <div className="settings-group">
              <h4>Notificações</h4>
              <label>
                <input type="checkbox" defaultChecked />
                Receber notificações por email
              </label>
            </div>
            <div className="settings-group">
              <h4>Privacidade</h4>
              <label>
                <input type="checkbox" />
                Perfil público
              </label>
            </div>
          </div>
        )
      default:
        return null
    }
  }

  return (
    <Maintenance user={user} onLogout={onLogout} />
  )
}

export default Dashboard
