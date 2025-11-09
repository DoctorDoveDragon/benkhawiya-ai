import React, { useState } from 'react'
import axios from 'axios'

const GoldenRatio = () => {
  const [n, setN] = useState(5)
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)

  const calculateProgression = async (value) => {
    setLoading(true)
    try {
      const response = await axios.get(`/api/cosmology/golden-ratio/${value}`)
      setResult(response.data)
    } catch (error) {
      console.error('Calculation failed:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    calculateProgression(n)
  }

  const quickValues = [1, 3, 5, 8, 13, 21]

  return (
    <div className="golden-ratio">
      <div className="section-header">
        <h2>Φ Golden Ratio Calculator</h2>
        <p className="section-description">
          Calculate Φ-based developmental progressions and cosmic growth patterns
        </p>
      </div>

      <div className="golden-info" title="The Golden Ratio (Φ ≈ 1.618) appears throughout nature and cosmic patterns">
        <p>
          The Golden Ratio (Φ = 1.618...) represents optimal growth and harmony in cosmic development. 
          Each progression stage (Φⁿ) indicates evolutionary milestones.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="calculation-form">
        <div className="form-group">
          <label htmlFor="progression-n" title="Enter the developmental stage (n) to calculate Φⁿ">
            Developmental Stage (n):
          </label>
          <input
            id="progression-n"
            type="number"
            value={n}
            onChange={(e) => setN(parseInt(e.target.value) || 0)}
            min="0"
            max="50"
            title="Stage of development (0-50). Higher values show exponential cosmic growth."
          />
        </div>
        
        <button 
          type="submit" 
          disabled={loading || n < 0}
          title="Calculate the golden ratio progression for this developmental stage"
        >
          {loading ? 'Calculating...' : 'Calculate Progression'}
        </button>
      </form>

      <div className="quick-calculations" title="Quick access to common Fibonacci sequence values">
        <h4>Quick Calculations</h4>
        <div className="quick-buttons">
          {quickValues.map(value => (
            <button
              key={value}
              type="button"
              onClick={() => {
                setN(value)
                calculateProgression(value)
              }}
              title={`Calculate Φ^${value} (Fibonacci sequence position)`}
            >
              Φ^{value}
            </button>
          ))}
        </div>
      </div>

      {result && (
        <div className="calculation-result">
          <h3>Calculation Result</h3>
          <div className="result-card" title={`Golden ratio progression at developmental stage ${result.n}`}>
            <div className="result-item">
              <strong>Developmental Stage:</strong> n = {result.n}
            </div>
            <div className="result-item">
              <strong>Golden Ratio (Φ):</strong> {result.golden_ratio}
            </div>
            <div className="result-item highlight" title="The progression value represents cosmic growth at this stage">
              <strong>Progression (Φⁿ):</strong> {result.progression}
            </div>
            <div className="result-description">
              {result.description}
            </div>
          </div>

          <div className="progression-context" title="Interpretation of this progression value in cosmic terms">
            <h4>Cosmic Interpretation</h4>
            <p>
              At stage {result.n}, the cosmic development has reached a harmony factor of {result.progression.toFixed(4)}. 
              This represents {result.n} iterative growth cycles following the golden ratio pattern found throughout nature.
            </p>
          </div>
        </div>
      )}
    </div>
  )
}

export default GoldenRatio
