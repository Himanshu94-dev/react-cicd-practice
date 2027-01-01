import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <main className="app">
      <h1>React CI/CD Practice Dashboard</h1>

      <p>
        Welcome to my new end-to-end CI/CD practice project.
      </p>

      <section className="status">
        <h2>Deployment Status</h2>
        <p>Application is running successfully!</p>
        <p>Environment: Development</p>
        <p>Version: v1</p>
      </section>

      <section className="counter">
        <h2>React Counter</h2>
        <p>Current Count: {count}</p>

        <button onClick={() => setCount((c) => c + 1)}>
          Increase Count
        </button>
      </section>
    </main>
  )
}

export default App
