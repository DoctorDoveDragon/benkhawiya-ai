import chromadb
from sentence_transformers import SentenceTransformer
from typing import List, Dict, Any, Optional
import json
import os

class BenkhawiyaKnowledgeGraph:
    def __init__(self, persist_directory: str = "./data/chroma_db"):
        self.client = chromadb.PersistentClient(path=persist_directory)
        self.embedder = SentenceTransformer('all-MiniLM-L6-v2')
        
        # Create collections for different knowledge domains
        self.collections = {
            "cosmology": self.client.get_or_create_collection("cosmology"),
            "principles": self.client.get_or_create_collection("principles"),
            "practices": self.client.get_or_create_collection("practices"),
            "history": self.client.get_or_create_collection("history")
        }
        
        # Initialize with core knowledge
        self._initialize_core_knowledge()
    
    def _initialize_core_knowledge(self):
        """Initialize knowledge graph with Benkhawiya core concepts"""
        core_principles = [
            {
                "name": "INUN-AMEN Continuum",
                "description": "Primordial ground of being before manifestation",
                "category": "cosmology",
                "mathematical": "INUN = lim (t→-∞) Ψ_universe"
            },
            {
                "name": "Council Governance", 
                "description": "Tetravalent ontology for reality navigation",
                "category": "governance",
                "mathematical": "[Â_holding, Â_boundary] = iℏ_amenÂ_vision"
            },
            {
                "name": "Golden Ratio Progression",
                "description": "Φ-based developmental sequence",
                "category": "mathematics", 
                "mathematical": "growth = Φ^n"
            }
        ]
        
        for principle in core_principles:
            self.add_knowledge_item(
                text=principle["description"],
                metadata=principle,
                collection_name="cosmology"
            )
    
    def add_knowledge_item(self, text: str, metadata: Dict[str, Any], collection_name: str = "cosmology"):
        """Add an item to the knowledge graph"""
        collection = self.collections[collection_name]
        embedding = self.embedder.encode(text).tolist()
        
        # Generate ID from metadata
        item_id = f"{collection_name}_{metadata.get('name', 'item')}_{len(collection.get()['ids'])}"
        
        collection.add(
            embeddings=[embedding],
            documents=[text],
            metadatas=[metadata],
            ids=[item_id]
        )
    
    def query_similar_concepts(self, query: str, n_results: int = 5, collection_name: str = "cosmology") -> List[Dict[str, Any]]:
        """Query for similar concepts in knowledge graph"""
        collection = self.collections[collection_name]
        query_embedding = self.embedder.encode(query).tolist()
        
        results = collection.query(
            query_embeddings=[query_embedding],
            n_results=n_results,
            include=["metadatas", "documents", "distances"]
        )
        
        formatted_results = []
        for i in range(len(results["ids"][0])):
            formatted_results.append({
                "id": results["ids"][0][i],
                "metadata": results["metadatas"][0][i],
                "document": results["documents"][0][i],
                "similarity_score": 1 - results["distances"][0][i]  # Convert distance to similarity
            })
        
        return formatted_results
    
    def get_context_for_question(self, question: str, max_context_items: int = 3) -> str:
        """Get relevant context from knowledge graph for a question"""
        similar_concepts = self.query_similar_concepts(question, n_results=max_context_items)
        
        context_parts = []
        for concept in similar_concepts:
            context_parts.append(
                f"Concept: {concept['metadata'].get('name', 'Unknown')}\n"
                f"Description: {concept['document']}\n"
                f"Relevance: {concept['similarity_score']:.3f}"
            )
        
        return "\n\n".join(context_parts) if context_parts else "No relevant context found."
