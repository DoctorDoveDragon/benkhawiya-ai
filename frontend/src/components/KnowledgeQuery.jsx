import React, { useState } from 'react'
import axios from 'axios'

const KnowledgeQuery = () => {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)

  const handleSearch = async (e) => {
    e.preventDefault()
    if (!query.trim()) return

    setLoading(true)
    try {
      const response = await axios.get(`/api/knowledge/query?query=${encodeURIComponent(query)}`)
      setResults(response.data.results)
    } catch (error) {
      console.error('Search failed:', error)
      setResults([])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="knowledge-query">
      <div className="section-header">
        <h2>📚 Knowledge Graph</h2>
        <p className="section-description">
          Query the cosmic knowledge base for relevant concepts and principles
        </p>
      </div>

      <form onSubmit={handleSearch} className="question-form">
        <div className="form-group">
          <label htmlFor="knowledge-query" title="Search for cosmic concepts, principles, or philosophical ideas">
            Search Knowledge:
          </label>
          <input
            id="knowledge-query"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Enter cosmic concepts, principles, or questions..."
            title="The knowledge graph contains Benkhawiya cosmological concepts and principles"
          />
        </div>
        
        <button 
          type="submit" 
          disabled={loading || !query.trim()}
          title="Search the knowledge base for relevant cosmic concepts"
        >
          {loading ? 'Searching...' : 'Search Knowledge'}
        </button>
      </form>

      <div className="search-results">
        <h3>Search Results ({results.length} found)</h3>
        {results.length > 0 ? (
          <div className="results-grid">
            {results.map((result, index) => (
              <div 
                key={index} 
                className="result-card"
                title={`Relevance: ${(result.similarity_score * 100).toFixed(1)}% - ${result.metadata.category || 'cosmic knowledge'}`}
              >
                <div className="result-header">
                  <h4>{result.metadata.name}</h4>
                  <span className="relevance-score">
                    {(result.similarity_score * 100).toFixed(1)}%
                  </span>
                </div>
                <div className="result-description">
                  {result.document}
                </div>
                {result.metadata.mathematical && (
                  <div className="result-mathematical" title="Mathematical representation of this concept">
                    <strong>Mathematical:</strong> {result.metadata.mathematical}
                  </div>
                )}
                {result.metadata.category && (
                  <div className="result-category">
                    <strong>Category:</strong> {result.metadata.category}
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : query && !loading && (
          <div className="no-results" title="No matching concepts found in the knowledge base">
            No relevant concepts found for "{query}". Try different terms or check the cosmic principles.
          </div>
        )}
      </div>
    </div>
  )
}

export default KnowledgeQuery
