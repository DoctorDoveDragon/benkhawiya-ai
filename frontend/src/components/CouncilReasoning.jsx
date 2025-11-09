import React, { useState } from 'react'
import axios from 'axios'

const CouncilReasoning = () => {
  const [question, setQuestion] = useState('')
  const [response, setResponse] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const aspectDescriptions = {
    sewu: "Nurturing Aspect: Focuses on emotional intelligence, community, relationships, and growth through connection and care",
    pelu: "Truth Aspect: Concerned with boundaries, integrity, measurement, and fundamental reality alignment", 
    ruwa: "Vision Aspect: Explores possibilities, innovation, perspective shifts, and future-oriented thinking",
    temu: "Structure Aspect: Deals with proportion, timing, manifestation, and organizational principles"
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!question.trim()) return

    setLoading(true)
    setError('')
    
    try {
      const result = await axios.post(`/api/reason/council?question=${encodeURIComponent(question)}`)
      setResponse(result.data)
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to get response from council')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="council-reasoning">
      <div className="section-header">
        <h2>🧭 Council Reasoning</h2>
        <p className="section-description">
          Present your question to the Tetravalent Council for multi-perspective cosmic analysis
        </p>
      </div>

      <form onSubmit={handleSubmit} className="question-form">
        <div className="form-group">
          <label htmlFor="question" title="Enter any question about ethics, decisions, relationships, or cosmic principles">
            Your Question:
          </label>
          <textarea
            id="question"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Ask about ethical dilemmas, community decisions, personal growth, or cosmic principles..."
            rows="4"
            title="The council will analyze your question from four complementary perspectives"
          />
        </div>
        
        <button 
          type="submit" 
          disabled={loading || !question.trim()}
          title="Submit your question to receive integrated wisdom from all four council aspects"
        >
          {loading ? 'Consulting Council...' : 'Consult the Council'}
        </button>
      </form>

      {error && (
        <div className="error-message" title="There was an issue processing your request">
          ❌ {error}
        </div>
      )}

      {response && (
        <div className="council-response">
          <div className="response-header">
            <h3>🎯 Integrated Decision</h3>
            <div className="metrics" title="Cosmic coherence measures alignment with universal principles; Consensus shows agreement level">
              <span className="coherence">Coherence: {(response.cosmic_coherence * 100).toFixed(1)}%</span>
              <span className="consensus">Consensus: {(response.consensus_level * 100).toFixed(1)}%</span>
            </div>
          </div>

          <div className="integrated-decision" title="Synthesized wisdom combining all council perspectives">
            <p>{response.integrated_decision}</p>
          </div>

          <div className="council-perspectives">
            <h4>Council Perspectives</h4>
            <div className="aspects-grid">
              {Object.entries(response.council_perspectives).map(([aspect, data]) => (
                <div 
                  key={aspect} 
                  className={`aspect-card ${aspect}`}
                  title={aspectDescriptions[aspect]}
                >
                  <div className="aspect-header">
                    <h5>{aspect.toUpperCase()}</h5>
                    <span className="principles-count">
                      {data.principles_applied.length} principle{data.principles_applied.length !== 1 ? 's' : ''}
                    </span>
                  </div>
                  <div className="aspect-content">
                    <div className="perspective" title="This aspect's unique viewpoint on the question">
                      <strong>Perspective:</strong> {data.perspective}
                    </div>
                    <div className="reasoning" title="The reasoning process behind this perspective">
                      <strong>Reasoning:</strong> {data.reasoning}
                    </div>
                    <div className="recommendation" title="Specific recommendations from this aspect">
                      <strong>Recommendation:</strong> {data.recommendation}
                    </div>
                    {data.principles_applied.length > 0 && (
                      <div className="principles" title="Cosmic principles applied in this analysis">
                        <strong>Principles Applied:</strong> {data.principles_applied.join(', ')}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {response.recommended_actions && response.recommended_actions.length > 0 && (
            <div className="recommended-actions" title="Actionable steps derived from council wisdom">
              <h4>Recommended Actions</h4>
              <ul>
                {response.recommended_actions.map((action, index) => (
                  <li key={index}>{action}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default CouncilReasoning
