import { useMemo, useState } from 'react'
import './App.css'

function App() {
  const [clicks, setClicks] = useState(0)
  const deployedAt = useMemo(() => new Date(), [])

  const mode = import.meta.env.MODE
  const baseUrl = import.meta.env.BASE_URL
  const isProd = import.meta.env.PROD

  return (
    <main className="page">
      <h1>Deployment Test</h1>
      <p className="subtitle">
        If you can see this page, the app is deployed and rendering.
      </p>

      <section className="card" aria-label="Build information">
        <h2>Info</h2>
        <dl className="kv">
          <div>
            <dt>Mode</dt>
            <dd>
              <code>{mode}</code>
            </dd>
          </div>
          <div>
            <dt>Prod build</dt>
            <dd>
              <code>{String(isProd)}</code>
            </dd>
          </div>
          <div>
            <dt>Base URL</dt>
            <dd>
              <code>{baseUrl}</code>
            </dd>
          </div>
          <div>
            <dt>URL</dt>
            <dd>
              <code>{typeof window !== 'undefined' ? window.location.href : ''}</code>
            </dd>
          </div>
          <div>
            <dt>Rendered at</dt>
            <dd>
              <code>{deployedAt.toISOString()}</code>
            </dd>
          </div>
        </dl>
      </section>

      <section className="card" aria-label="Interactivity check">
        <h2>Interactivity</h2>
        <p className="subtitle">Clicking should update immediately.</p>
        <button className="counter" onClick={() => setClicks((c) => c + 1)}>
          Clicks: {clicks}
        </button>
      </section>
    </main>
  )
}

export default App
