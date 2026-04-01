import './App.css'

function App() {
  const profile = {
    name: 'Your Name',
    role: 'Frontend Developer',
    location: 'City, Country',
    summary:
      'I build clean, fast web experiences with React, TypeScript, and modern tooling.',
    email: 'you@example.com',
    links: {
      github: 'https://github.com/your-username',
      linkedin: 'https://www.linkedin.com/in/your-handle/',
    },
  }

  const projects = [
    {
      title: 'Project One',
      description: 'A short description of what this project does and why it matters.',
      stack: ['React', 'TypeScript', 'Vite'],
      href: 'https://example.com',
    },
    {
      title: 'Project Two',
      description: 'Another project highlight with a clear outcome or impact.',
      stack: ['Node.js', 'API'],
      href: 'https://example.com',
    },
  ]

  return (
    <div className="shell">
      <header className="topbar">
        <a className="brand" href="#home">
          {profile.name}
        </a>
        <nav className="nav" aria-label="Primary">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main className="content">
        <section id="home" className="hero">
          <p className="kicker">
            <span className="pill">{profile.role}</span>
            <span className="dot" aria-hidden="true">
              •
            </span>
            <span>{profile.location}</span>
          </p>
          <h1>
            Hi, I’m <span className="accent">{profile.name}</span>.
          </h1>
          <p className="subtitle">{profile.summary}</p>

          <div className="actions">
            <a className="primary" href={`mailto:${profile.email}`}>
              Email me
            </a>
            <a className="secondary" href="#projects">
              View projects
            </a>
          </div>
        </section>

        <section id="about" className="section">
          <h2>About</h2>
          <p className="subtitle">
            I focus on responsive UI, accessible components, and maintainable code.
            I enjoy shipping small, high-quality features end-to-end.
          </p>

          <div className="card">
            <h3>Skills</h3>
            <ul className="tags" aria-label="Skills list">
              <li>
                <code>React</code>
              </li>
              <li>
                <code>TypeScript</code>
              </li>
              <li>
                <code>CSS</code>
              </li>
              <li>
                <code>Vite</code>
              </li>
              <li>
                <code>Node.js</code>
              </li>
            </ul>
          </div>
        </section>

        <section id="projects" className="section">
          <h2>Projects</h2>
          <div className="grid" role="list">
            {projects.map((p) => (
              <article className="card" role="listitem" key={p.title}>
                <h3>{p.title}</h3>
                <p className="subtitle">{p.description}</p>
                <ul className="tags" aria-label={`${p.title} tech stack`}>
                  {p.stack.map((s) => (
                    <li key={s}>
                      <code>{s}</code>
                    </li>
                  ))}
                </ul>
                <a className="link" href={p.href} target="_blank" rel="noreferrer">
                  Live / Repo
                </a>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="section">
          <h2>Contact</h2>
          <div className="card">
            <p className="subtitle">
              Want to work together? The fastest way to reach me is email.
            </p>
            <dl className="kv">
              <div>
                <dt>Email</dt>
                <dd>
                  <a href={`mailto:${profile.email}`}>{profile.email}</a>
                </dd>
              </div>
              <div>
                <dt>GitHub</dt>
                <dd>
                  <a href={profile.links.github} target="_blank" rel="noreferrer">
                    {profile.links.github}
                  </a>
                </dd>
              </div>
              <div>
                <dt>LinkedIn</dt>
                <dd>
                  <a href={profile.links.linkedin} target="_blank" rel="noreferrer">
                    {profile.links.linkedin}
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </section>
      </main>

      <footer className="footer">
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
      </footer>
    </div>
  )
}

export default App
