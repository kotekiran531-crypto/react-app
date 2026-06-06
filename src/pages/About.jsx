import './About.css'

const stack = [
  { name: 'React 18', role: 'UI Framework', color: '#61dafb' },
  { name: 'Vite 5', role: 'Build Tool', color: '#bd34fe' },
  { name: 'React Router 6', role: 'Client Routing', color: '#f44250' },
  { name: 'CSS Modules', role: 'Styling', color: '#7c6aff' },
]

export default function About() {
  return (
    <div className="about">
      <div className="about-header">
        <h1 className="page-title">About <span className="gradient-text">This App</span></h1>
        <p className="page-sub">A clean starter template to get your React project running — on your machine and your network.</p>
      </div>

      <div className="about-grid">
        <div className="about-text">
          <h2>What's included</h2>
          <p>This template gives you a solid foundation: a routing setup with 3 pages, a fixed navbar, global CSS variables for theming, and a Vite config ready for both development and production builds.</p>
          <p>Run <code>npm run build</code> to generate the <code>dist/</code> bundle. Serve it with <code>npm run preview</code> to access it from any device on your local network.</p>
        </div>

        <div className="stack-list">
          <h2>Tech Stack</h2>
          {stack.map(item => (
            <div className="stack-item" key={item.name}>
              <span className="stack-dot" style={{ background: item.color }} />
              <div>
                <strong>{item.name}</strong>
                <span>{item.role}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
