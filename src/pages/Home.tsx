import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="landing">
      <section className="hero">
        <div className="hero-text">
          <h1>
            Cada comentário é <br /> uma oportunidade
          </h1>
          <p>
            Transformamos feedback dos seus clientes em ações estratégicas que
            aumentam suas vendas.
          </p>

          <Link to="/register" className="btn-primary">
            Comece agora
          </Link>
        </div>
      </section>

      <section className="metrics-image-container">
        <div className="metrics">
          <h2>Resultados que falam por si:</h2>
          <div className="metrics-grid">
            <div className="metric-card">
              <span className="metric-icon">💬</span>
              <h3>5.000+</h3>
              <p>Comentários</p>
            </div>
            <div className="metric-card">
              <span className="metric-icon">🏢</span>
              <h3>120+</h3>
              <p>Empresas</p>
            </div>
            <div className="metric-card">
              <span className="metric-icon">📊</span>
              <h3>30%</h3>
              <p>Reservas</p>
            </div>
          </div>
        </div>

        <div className="hero-image">
          <img src="/image.png" alt="Pessoa analisando dados" />
        </div>
      </section>
    </div>
  );
}
