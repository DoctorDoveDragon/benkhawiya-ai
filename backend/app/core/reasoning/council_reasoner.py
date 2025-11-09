import asyncio
from typing import Dict, List, Any, Optional
from pydantic import BaseModel
from app.core.cosmology.primordial_engine import CouncilAspect, CosmicPrinciple

class CouncilPerspective(BaseModel):
    aspect: CouncilAspect
    perspective: str
    reasoning: str
    recommendation: str
    principles_applied: List[str]

class CouncilDecision(BaseModel):
    integrated_decision: str
    council_perspectives: Dict[str, CouncilPerspective]
    consensus_level: float
    recommended_actions: List[str]
    cosmic_coherence: float

class CouncilReasoningEngine:
    def __init__(self, primordial_engine):
        self.primordial_engine = primordial_engine
        self.aspect_frameworks = self._initialize_aspect_frameworks()
    
    def _initialize_aspect_frameworks(self) -> Dict[CouncilAspect, Dict[str, Any]]:
        """Initialize reasoning frameworks for each council aspect"""
        return {
            CouncilAspect.SEWU: {
                "focus": ["nurturing", "connection", "emotional_intelligence", "community"],
                "questions": [
                    "How does this nurture growth?",
                    "What connections need attention?",
                    "How does this affect relationships?"
                ]
            },
            CouncilAspect.PELU: {
                "focus": ["truth", "boundaries", "integrity", "measurement"],
                "questions": [
                    "What is the fundamental truth here?",
                    "What boundaries need establishment?",
                    "How do we measure accuracy?"
                ]
            },
            CouncilAspect.RUWA: {
                "focus": ["vision", "possibility", "innovation", "perspective"],
                "questions": [
                    "What future possibilities exist?",
                    "How can perspective be shifted?",
                    "What visionary paths are available?"
                ]
            },
            CouncilAspect.TEMU: {
                "focus": ["structure", "proportion", "timing", "manifestation"],
                "questions": [
                    "What structural changes are needed?",
                    "How is proportion maintained?",
                    "What is the optimal timing?"
                ]
            }
        }
    
    async def analyze_from_perspective(self, question: str, aspect: CouncilAspect, context: Dict[str, Any]) -> CouncilPerspective:
        """Analyze a question from specific council aspect perspective"""
        framework = self.aspect_frameworks[aspect]
        principles = self.primordial_engine.get_principle_by_aspect(aspect)
        
        # Simulate AI reasoning (replace with actual LLM integration)
        perspective = f"{aspect.value.upper()} analyzes through {framework['focus']}"
        reasoning = f"Considering questions: {framework['questions']}"
        recommendation = f"Apply principles: {[p.name for p in principles[:2]]}"
        
        return CouncilPerspective(
            aspect=aspect,
            perspective=perspective,
            reasoning=reasoning,
            recommendation=recommendation,
            principles_applied=[p.name for p in principles[:2]]
        )
    
    async def integrated_reasoning(self, question: str, context: Optional[Dict] = None) -> CouncilDecision:
        """Execute multi-aspect council reasoning"""
        if context is None:
            context = {}
        
        # Analyze from all council aspects concurrently
        tasks = []
        for aspect in CouncilAspect:
            task = self.analyze_from_perspective(question, aspect, context)
            tasks.append(task)
        
        perspectives_list = await asyncio.gather(*tasks)
        
        # Convert to dictionary
        perspectives = {p.aspect.value: p for p in perspectives_list}
        
        # Synthesize integrated decision
        integrated_decision = self._synthesize_decision(perspectives)
        consensus_level = self._calculate_consensus(perspectives)
        recommended_actions = self._generate_actions(perspectives)
        
        # Calculate cosmic coherence
        all_principles = []
        for perspective in perspectives.values():
            all_principles.extend(perspective.principles_applied)
        cosmic_coherence = self.primordial_engine.cosmic_coherence_score(all_principles)
        
        return CouncilDecision(
            integrated_decision=integrated_decision,
            council_perspectives=perspectives,
            consensus_level=consensus_level,
            recommended_actions=recommended_actions,
            cosmic_coherence=cosmic_coherence
        )
    
    def _synthesize_decision(self, perspectives: Dict[str, CouncilPerspective]) -> str:
        """Synthesize all council perspectives into unified decision"""
        aspects_contributions = []
        for aspect, perspective in perspectives.items():
            aspects_contributions.append(f"{aspect.upper()}: {perspective.recommendation}")
        
        return f"Integrated decision synthesizing {len(aspects_contributions)} council perspectives: {' | '.join(aspects_contributions)}"
    
    def _calculate_consensus(self, perspectives: Dict[str, CouncilPerspective]) -> float:
        """Calculate consensus level among council aspects"""
        # Simple consensus calculation - can be enhanced
        total_aspects = len(perspectives)
        if total_aspects == 0:
            return 0.0
        
        # Check if recommendations align (simplified)
        recommendations = [p.recommendation for p in perspectives.values()]
        unique_recommendations = len(set(recommendations))
        
        return 1.0 - (unique_recommendations / total_aspects)
    
    def _generate_actions(self, perspectives: Dict[str, CouncilPerspective]) -> List[str]:
        """Generate actionable recommendations from council perspectives"""
        actions = []
        for perspective in perspectives.values():
            # Extract actionable items from recommendations
            action = f"Apply {perspective.aspect.value} wisdom: {perspective.recommendation[:50]}..."
            actions.append(action)
        
        return actions
