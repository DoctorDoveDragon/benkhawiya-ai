import React, { useState, useEffect } from 'react'
import axios from 'axios'

const PrinciplesView = () => {
  const [principles, setPrinciples] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    fetchPrinciples()
  }, [])

  const fetchPrinciples = async () => {
    try {
      const response = await axios.get('/api/principles')
      setPrinciples(response.data.principles)
    } catch (error) {
      console.error('Failed to fetch principles:', error)
    } finally {
      setLoading(false)
    }
  }

  const aspectDescriptions = {
    sewu: "Nurturing & Connection: Principles of harmony, relationship-building, emotional intelligence, and community growth",
    pelu: "Truth & Boundaries: Principles of integrity, reality alignment, measurement, and ethical boundaries", 
    ruwa: "Vision & Possibility: Principles of innovation, perspective, future-thinking, and creative potential",
    temu: "Structure & Manifestation: Principles of organization, timing, proportion, and practical implementation"
  }

  const filteredPrinciples = filter === 'all' 
    ? principles 
    : principles.filter(p => p.council_aspect === filter)

  if (loading) return <div className="loading">Loading cosmic principles...</div>

  return (
    <div className="principles-view">
      <div className="section-header">
        <h2>📜 Cosmic Principles</h2>
        <p className="section-description">
          Explore the 42 Ka Cube moral architecture - the foundation of Benkhawiya cosmic reasoning
        </p>
      </div>

      <div className="filter-controls">
        <label title="Filter principles by council aspect to focus on specific wisdom domains">
          Filter by Council Aspect:
        </label>
        <select 
          value={filter} 
          onChange={(e) => setFilter(e.target.value)}
          title="Select a council aspect to view related principles"
        >
          <option value="all">All Aspects</option>
          <option value="sewu">SEWU (Nurturing)</option>
          <option value="pelu">PELU (Truth)</option>
          <option value="ruwa">RUWA (Vision)</option>
          <option value="temu">TEMU (Structure)</option>
        </select>
      </div>

      <div className="principles-grid">
        {filteredPrinciples.map(principle => (
          <div 
            key={principle.id} 
            className={`principle-card ${principle.council_aspect}`}
            title={aspectDescriptions[principle.council_aspect]}
          >
            <div className="principle-header">
              <h3>{principle.name}</h3>
              <span className="aspect-badge" title={`Council Aspect: ${principle.council_aspect.toUpperCase()}`}>
                {principle.council_aspect}
              </span>
            </div>
            <div className="principle-meaning" title="Core meaning and significance of this principle">
              <strong>Meaning:</strong> {principle.meaning}
            </div>
            <div className="principle-description" title="Detailed explanation of the principle">
              {principle.description}
            </div>
            <div className="principle-mathematical" title="Mathematical representation in cosmic terms">
              <strong>Mathematical:</strong> {principle.mathematical_representation}
            </div>
            <div className="principle-application" title="Practical applications in daily life and decision-making">
              <strong>Application:</strong> {principle.practical_application}
            </div>
          </div>
        ))}
      </div>

      <div className="principles-summary" title="Overview of principles distribution across council aspects">
        <h4>Principles Summary</h4>
        <div className="aspects-summary">
          {Object.entries(aspectDescriptions).map(([aspect, description]) => (
            <div key={aspect} className="aspect-summary">
              <span className="aspect-name">{aspect.toUpperCase()}:</span>
              <span className="principle-count">
                {principles.filter(p => p.council_aspect === aspect).length} principles
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default PrinciplesView
