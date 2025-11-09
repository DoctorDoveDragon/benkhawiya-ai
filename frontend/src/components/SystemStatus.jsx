import React, { useState, useEffect } from 'react'
import axios from 'axios'

const SystemStatus = () => {
  const [status, setStatus] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchStatus()
    const interval = setInterval(fetchStatus, 30000) // Refresh every 30 seconds
    return () => clearInterval(interval)
  }, [])

  const fetchStatus = async () => {
    try {
      const response = await axios.get('/api/health')
      setStatus(response.data)
    } catch (error) {
      console.error('Status check failed:', error)
      setStatus({ status: 'unreachable', components: {} })
    } finally {
      setLoading(false)
    }
  }

  const componentDescriptions = {
    primordial_engine: "Core cosmic principles engine implementing the 42 Ka Cube moral architecture",
    council_reasoner: "Tetravalent council reasoning system (SEWU, PELU, RUWA, TEMU aspects)",
    knowledge_graph: "Cosmic knowledge base with vector embeddings and semantic search capabilities"
  }

  if (loading) return <div className="loading">Checking system status...</div>

  return (
    <div className="system-status">
      <div className="section-header">
        <h2>⚡ System Status</h2>
        <p className="section-description">
          Monitor the health and operational status of Benkhawiya AI components
        </p>
      </div>

      <div className="status-overview">
        <div className={`status-card ${status.status}`} title="Overall system health and availability">
          <h3>System Status</h3>
          <div className="status-indicator">
            <span className={`status-dot ${status.status}`}></span>
            <span className="status-text">{status.status?.toUpperCase() || 'UNKNOWN'}</span>
          </div>
          <p className="status-message">
            {status.status === 'healthy' 
              ? 'All systems operational and responding normally' 
              : status.status === 'degraded'
              ? 'Some components may be experiencing issues'
              : 'System is unreachable or experiencing major issues'
            }
          </p>
        </div>
      </div>

      <div className="components-status">
        <h3>Component Status</h3>
        <div className="components-grid">
          {status.components && Object.entries(status.components).map(([component, isHealthy]) => (
            <div 
              key={component} 
              className={`component-card ${isHealthy ? 'healthy' : 'unhealthy'}`}
              title={componentDescriptions[component] || 'System component'}
            >
              <div className="component-header">
                <h4>{component.replace(/_/g, ' ').toUpperCase()}</h4>
                <span className={`component-indicator ${isHealthy ? 'healthy' : 'unhealthy'}`}>
                  {isHealthy ? '✓' : '✗'}
                </span>
              </div>
              <div className="component-description">
                {componentDescriptions[component] || 'System component'}
              </div>
              <div className="component-status">
                Status: <span className={isHealthy ? 'healthy' : 'unhealthy'}>
                  {isHealthy ? 'Operational' : 'Unavailable'}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="system-info" title="Technical information about the Benkhawiya AI system">
        <h3>System Information</h3>
        <div className="info-grid">
          <div className="info-item" title="Cosmic reasoning framework foundation">
            <strong>Framework:</strong> Tetravalent Council Ontology
          </div>
          <div className="info-item" title="Moral architecture basis">
            <strong>Architecture:</strong> 42 Ka Cube Principles
          </div>
          <div className="info-item" title="Mathematical foundation">
            <strong>Mathematics:</strong> Golden Ratio (Φ) Progression
          </div>
          <div className="info-item" title="Current operational version">
            <strong>Version:</strong> 1.0.0
          </div>
        </div>
      </div>

      <div className="refresh-controls">
        <button 
          onClick={fetchStatus}
          title="Manually refresh system status and component health"
        >
          Refresh Status
        </button>
        <span className="last-updated" title="Status is automatically refreshed every 30 seconds">
          Auto-refreshes every 30 seconds
        </span>
      </div>
    </div>
  )
}

export default SystemStatus
