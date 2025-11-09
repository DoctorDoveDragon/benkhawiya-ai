from typing import List, Dict, Any, Optional
import json

class SimpleKnowledgeGraph:
    def __init__(self):
        self.knowledge_base = {
            "cosmology": [
                {
                    "id": "cosmo_1",
                    "name": "INUN-AMEN Continuum",
                    "description": "Primordial ground of being before manifestation",
                    "category": "cosmology",
                    "mathematical": "INUN = lim (t→-∞) Ψ_universe"
                },
                {
                    "id": "cosmo_2", 
                    "name": "Council Governance",
                    "description": "Tetravalent ontology for reality navigation",
                    "category": "governance",
                    "mathematical": "[Â_holding, Â_boundary] = iℏ_amenÂ_vision"
                },
                {
                    "id": "cosmo_3",
                    "name": "Golden Ratio Progression", 
                    "description": "Φ-based developmental sequence",
                    "category": "mathematics",
                    "mathematical": "growth = Φ^n"
                }
            ]
        }
    
    def get_context_for_question(self, question: str) -> str:
        """Simple context retrieval without embeddings"""
        context_parts = []
        for item in self.knowledge_base["cosmology"]:
            context_parts.append(f"Concept: {item['name']}\nDescription: {item['description']}")
        
        return "\n\n".join(context_parts) if context_parts else "No relevant context found."
    
    def query_similar_concepts(self, query: str, n_results: int = 3, collection_name: str = "cosmology") -> List[Dict[str, Any]]:
        """Simple similarity search without embeddings"""
        # Simple keyword matching
        query_lower = query.lower()
        results = []
        
        for item in self.knowledge_base.get(collection_name, []):
            score = 0.0
            if query_lower in item["name"].lower():
                score = 0.9
            elif query_lower in item["description"].lower():
                score = 0.7
            elif any(word in query_lower for word in item["description"].lower().split()):
                score = 0.5
            
            if score > 0:
                results.append({
                    "id": item["id"],
                    "metadata": item,
                    "document": item["description"],
                    "similarity_score": score
                })
        
        # Sort by score and limit results
        results.sort(key=lambda x: x["similarity_score"], reverse=True)
        return results[:n_results]
