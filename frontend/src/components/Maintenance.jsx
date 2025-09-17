import './Maintenance.css'

const Maintenance = ({ user, onLogout }) => {
  return (
    <div className="maintenance-container">
      <div className="maintenance-header">
        <div className="header-content">
          <h1>Sistema em Manutenção</h1>
          <div className="user-info">
            <span>Olá, {user?.name}</span>
            <button onClick={onLogout} className="logout-button">
              Sair
            </button>
          </div>
        </div>
      </div>

      <div className="maintenance-content">
        <div className="maintenance-card">
          
          <h2>🔧 Sistema Temporariamente Indisponível</h2>
          
          <div className="maintenance-message">
            <p>Nosso sistema está passando por uma manutenção programada para melhorar a sua experiência.</p>
            
            <div className="maintenance-details">
              <div className="detail-item">
                <strong>⏰ Tempo Estimado:</strong>
                <span>2-4 horas</span>
              </div>
              <div className="detail-item">
                <strong>📅 Data:</strong>
                <span>{new Date().toLocaleDateString('pt-BR')}</span>
              </div>
              <div className="detail-item">
                <strong>🕐 Início:</strong>
                <span>{new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}</span>
              </div>
            </div>
          </div>

          <div className="progress-container">
            <div className="progress-bar">
              <div className="progress-fill"></div>
            </div>
            <p className="progress-text">Manutenção em andamento...</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Maintenance
