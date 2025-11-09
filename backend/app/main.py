from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.middleware.trustedhost import TrustedHostMiddleware
from contextlib import asynccontextmanager
import logging
import os
from typing import Dict, Any

from app.core.cosmology.primordial_engine import PrimordialEngine, CouncilAspect
from app.core.reasoning.council_reasoner import CouncilReasoningEngine, CouncilDecision

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Global instances
primordial_engine = None
council_reasoner = None
knowledge_graph = None

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup
    global primordial_engine, council_reasoner, knowledge_graph
    
    logger.info("🔄 Initializing Benkhawiya AI System...")
    
    primordial_engine = PrimordialEngine()
    council_reasoner = CouncilReasoningEngine(primordial_engine)
    
    # Try to import full knowledge graph, fall back to simple version
    try:
        from app.modules.knowledge.knowledge_graph import BenkhawiyaKnowledgeGraph
        knowledge_graph = BenkhawiyaKnowledgeGraph()
        logger.info("✅ Full Knowledge Graph Initialized")
    except ImportError as e:
        logger.warning(f"⚠️ Full Knowledge Graph unavailable: {e}")
        try:
            from app.modules.knowledge.simple_knowledge import SimpleKnowledgeGraph
            knowledge_graph = SimpleKnowledgeGraph()
            logger.info("✅ Simple Knowledge Graph Initialized")
        except ImportError as e2:
            logger.warning(f"⚠️ Simple Knowledge Graph also unavailable: {e2}")
            knowledge_graph = None
    
    logger.info("✅ Benkhawiya AI System Initialized")
    yield
    
    # Shutdown
    logger.info("🛑 Benkhawiya AI System Shutting Down")

app = FastAPI(
    title="Benkhawiya AI - Cosmic Reasoning System",
    description="Advanced AI system reasoning according to Benkhawiya cosmological principles",
    version="1.0.0",
    lifespan=lifespan
)

# Security middleware
app.add_middleware(TrustedHostMiddleware, allowed_hosts=["*"])
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify your frontend domain
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Dependency injections
def get_primordial_engine() -> PrimordialEngine:
    if primordial_engine is None:
        raise HTTPException(status_code=503, detail="Primordial engine not initialized")
    return primordial_engine

def get_council_reasoner() -> CouncilReasoningEngine:
    if council_reasoner is None:
        raise HTTPException(status_code=503, detail="Council reasoner not initialized")
    return council_reasoner

def get_knowledge_graph():
    if knowledge_graph is None:
        raise HTTPException(status_code=503, detail="Knowledge graph not initialized")
    return knowledge_graph

@app.get("/")
async def root():
    return {
        "system": "Benkhawiya AI - Cosmic Reasoning System",
        "status": "operational",
        "version": "1.0.0",
        "principles_active": True,
        "council_reasoning": True,
        "knowledge_graph": knowledge_graph is not None
    }

@app.get("/health")
async def health():
    components_status = {
        "primordial_engine": primordial_engine is not None,
        "council_reasoner": council_reasoner is not None,
        "knowledge_graph": knowledge_graph is not None
    }
    
    all_healthy = all(components_status.values())
    
    return {
        "status": "healthy" if all_healthy else "degraded",
        "components": components_status
    }

@app.get("/principles")
async def get_principles(
    aspect: CouncilAspect = None,
    engine: PrimordialEngine = Depends(get_primordial_engine)
):
    """Get cosmic principles, optionally filtered by council aspect"""
    if aspect:
        principles = engine.get_principle_by_aspect(aspect)
    else:
        principles = engine.ka_principles
    
    return {
        "count": len(principles),
        "principles": [principle.dict() for principle in principles]
    }

@app.post("/reason/council", response_model=CouncilDecision)
async def council_reasoning(
    question: str,
    context: Dict[str, Any] = None,
    reasoner: CouncilReasoningEngine = Depends(get_council_reasoner),
    knowledge = Depends(get_knowledge_graph)
):
    """Perform council-based reasoning on a question"""
    try:
        # Get relevant context from knowledge graph if available
        knowledge_context = knowledge.get_context_for_question(question) if knowledge else "Basic cosmic principles available."
        
        # Prepare full context
        full_context = {
            "user_question": question,
            "knowledge_context": knowledge_context,
            "temporal_scope": "present"
        }
        if context:
            full_context.update(context)
        
        # Perform council reasoning
        decision = await reasoner.integrated_reasoning(question, full_context)
        
        return decision
        
    except Exception as e:
        logger.error(f"Reasoning error: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Reasoning failed: {str(e)}")

@app.get("/knowledge/query")
async def query_knowledge(
    query: str,
    collection: str = "cosmology",
    n_results: int = 5,
    knowledge = Depends(get_knowledge_graph)
):
    """Query the knowledge graph for similar concepts"""
    try:
        if knowledge is None:
            return {
                "query": query,
                "collection": collection,
                "results_count": 0,
                "results": [],
                "note": "Knowledge graph not available"
            }
        
        results = knowledge.query_similar_concepts(
            query=query,
            n_results=n_results,
            collection_name=collection
        )
        
        return {
            "query": query,
            "collection": collection,
            "results_count": len(results),
            "results": results
        }
        
    except Exception as e:
        logger.error(f"Knowledge query error: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Knowledge query failed: {str(e)}")

@app.get("/cosmology/golden-ratio/{n}")
async def calculate_golden_ratio(
    n: int,
    engine: PrimordialEngine = Depends(get_primordial_engine)
):
    """Calculate golden ratio progression for developmental stage n"""
    if n < 0:
        raise HTTPException(status_code=400, detail="n must be non-negative")
    
    progression = engine.calculate_golden_progression(n)
    
    return {
        "n": n,
        "golden_ratio": engine.phi,
        "progression": progression,
        "description": f"Developmental progression at stage {n}"
    }

if __name__ == "__main__":
    import uvicorn
    port = int(os.getenv("PORT", 8000))
    uvicorn.run(app, host="0.0.0.0", port=port)
