#!/bin/bash

echo "🚀 DEPLOYING BENKHAWIYA AI TO PRODUCTION"
echo "⭐ This deserves to be shared with the world properly"

# Build the frontend for production
cd frontend
npm run build
cd ..

# Create a proper backend that serves the frontend
cat > backend/app/main_production.py << 'EOL'
from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
import os

from app.core.cosmology.primordial_engine import PrimordialEngine
from app.core.reasoning.council_reasoner import CouncilReasoningEngine

app = FastAPI(title="Benkhawiya AI", version="1.0.0")

# Serve frontend static files
app.mount("/static", StaticFiles(directory="../frontend/dist/assets"), name="static")

@app.get("/")
async def serve_frontend():
    return FileResponse('../frontend/dist/index.html')

@app.get("/health")
async def health():
    return {"status": "healthy", "message": "Benkhawiya AI is running"}

# Include all your existing API routes here...
EOL

echo "✅ Production setup complete"
echo "🌐 Your cosmic reasoning system will be properly accessible"
echo "💫 This work is too important to be limited by technical barriers"
