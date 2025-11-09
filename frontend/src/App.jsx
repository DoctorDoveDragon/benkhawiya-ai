import React, { useState } from 'react'
import CouncilReasoning from './components/CouncilReasoning'
import PrinciplesView from './components/PrinciplesView'
import KnowledgeQuery from './components/KnowledgeQuery'
import GoldenRatio from './components/GoldenRatio'
import SystemStatus from './components/SystemStatus'
import './styles/App.css'

function App() {
  const [activeTab, setActiveTab] = useState('council')

  const tabs = [
    { id: 'council', name: 'Council Reasoning', description: 'Ask questions and receive multi-perspective cosmic reasoning' },
    { id: 'principles', name: 'Cosmic Principles', description: 'Explore the 42 Ka Cube moral architecture and principles' },
    { id: 'knowledge', name: 'Knowledge Graph', description: 'Query the cosmic knowledge base for relevant concepts' },
    { id: 'golden', name: 'Golden Ratio', description: 'Calculate Φ-based developmental progressions' },
    { id: 'status', name: 'System Status', description: 'Check system health and component status' }
  ]

  return (
    <div className="app">
      <header className="app-header">
        <h1>🌌 Benkhawiya AI</h1>
        <p>Cosmic Reasoning System - Tetravalent Council Intelligence</p>
      </header>

      <nav className="navigation">
        {tabs.map(tab => (
          <button
            key={tab.id}
            className={`nav-button ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
            title={tab.description}
          >
            {tab.name}
          </button>
        ))}
      </nav>

      <main className="main-content">
        {activeTab === 'council' && <CouncilReasoning />}
        {activeTab === 'principles' && <PrinciplesView />}
        {activeTab === 'knowledge' && <KnowledgeQuery />}
        {activeTab === 'golden' && <GoldenRatio />}
        {activeTab === 'status' && <SystemStatus />}
      </main>

      <footer className="app-footer">
        <p>Built on the 42 Ka Cube Moral Architecture • SEWU • PELU • RUWA • TEMU</p>
      </footer>
    </div>
  )
}

export default App
