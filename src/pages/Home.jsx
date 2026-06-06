import { Link } from 'react-router-dom'
import './Home.css'

export default function Home() {
  const features = [
    { icon: '⚡', title: 'Fast', desc: 'Built with Vite for lightning-fast HMR and optimized builds.' },
    { icon: '🧩', title: 'Modular', desc: 'Clean component architecture, easy to extend and maintain.' },
    { icon: '🌐', title: 'Network Ready', desc: 'Configured to serve on your local network out of the box.' },
  ]

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-glow" />
        <p className="hero-tag">React + Vite Starter</p>
        <h1 className="hero-title">Build something<br /><span className="gradient-text">remarkable.</span></h1>
        <p className="hero-sub">A minimal, production-ready React app with routing, clean design, and network-accessible dev/preview server.</p>
        <div className="hero-actions">
          <Link to="/about" className="btn-primary">Learn More</Link>
          <Link to="/contact" className="btn-ghost">Get in Touch</Link>
        </div>
      </section>

      <section className="features">
        {features.map(f => (
          <div className="card" key={f.title}>
            <span className="card-icon">{f.icon}</span>
            <h3>{f.title}</h3>
            <p>{f.desc}</p>
          </div>
        ))}
      </section>
    </div>
  )
}
