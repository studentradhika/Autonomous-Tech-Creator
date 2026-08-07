import { useState } from 'react'
import './App.css'

const initialActivities = [
  'Observed emerging AI tools',
  'Selected an idea to explore',
  'Created an initial solution outline',
]

function App() {
  const [agentStatus, setAgentStatus] = useState('🟢 Autonomous')
  const [currentGoal, setCurrentGoal] = useState(
    'Observe trends and generate a useful technology idea.'
  )
  const [activities, setActivities] = useState(initialActivities)
  const [idea, setIdea] = useState({
    title: 'AI Study Companion',
    description:
      'An autonomous assistant that observes learner progress, identifies weak areas, and creates a personalised study plan.',
  })

  function runAutonomousCycle() {
    setAgentStatus('🟣 Creating and improving an idea')
    setCurrentGoal('Improve the idea using autonomous critique.')

    setIdea({
      title: 'Adaptive AI Study Companion',
      description:
        'A learning companion that observes progress, detects weak topics, creates a study plan, critiques its effectiveness, and improves the plan over time.',
    })

    setActivities((previousActivities) => [
      'Remembered learner preferences for future recommendations',
      'Improved the solution after self-critique',
      'Critiqued the first idea for missing personalisation',
      'Created an improved technology solution',
      ...previousActivities,
    ])
  }

  return (
    <main>
      <header className="hero">
        <p className="eyebrow">AUTONOMOUS AI CREATOR</p>
        <h1>TECHNOVA</h1>
        <p>Observe. Decide. Create. Critique. Improve. Remember.</p>
      </header>

      <section className="status-card">
        <div>
          <h2>Agent Status</h2>
          <p className="status">{agentStatus}</p>
        </div>

        <button onClick={runAutonomousCycle}>
          Run Autonomous Cycle
        </button>
      </section>

      <section>
        <h2>Current Goal</h2>
        <p>{currentGoal}</p>
      </section>

      <section>
        <h2>Generated Idea</h2>
        <h3>{idea.title}</h3>
        <p>{idea.description}</p>
      </section>

      <section>
        <h2>Recent Activity & Memory</h2>
        <ul>
          {activities.map((activity, index) => (
            <li key={index}>{activity}</li>
          ))}
        </ul>
      </section>
    </main>
  )
}

export default App