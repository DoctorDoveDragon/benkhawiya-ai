#!/bin/bash

echo "🚀 Deploying Benkhawiya AI to Railway"

# Check if in virtual environment
if [ -z "$VIRTUAL_ENV" ]; then
    echo "⚠️  Not in virtual environment. Activate with: source benkhawiya_env/bin/activate"
    exit 1
fi

# Install Railway CLI if needed
if ! command -v railway &> /dev/null; then
    echo "📥 Installing Railway CLI..."
    curl -fsSL https://railway.app/install.sh | sh
fi

# Login to Railway
echo "🔐 Logging into Railway..."
railway login

# Initialize git if not already
if [ ! -d ".git" ]; then
    git init
    git add .
    git commit -m "feat: Initial Benkhawiya AI deployment"
fi

# Deploy
echo "🚂 Deploying to Railway..."
railway up

echo "✅ Deployment initiated!"
echo "📊 Monitor deployment at: https://railway.app"
echo "🌐 Your API will be available at your Railway domain"
echo ""
echo "Quick test after deployment:"
echo "curl https://your-app.railway.app/health"
echo "curl -X POST https://your-app.railway.app/reason/council -H \"Content-Type: application/json\" -d '{\"question\":\"What is cosmic sovereignty?\"}'"
