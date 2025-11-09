# Railway Deployment for Sacred Tree Backend

## Environment Variables needed in Railway:
DATABASE_URL=postgresql://user:pass@host:5432/sacredtree
KNOWLEDGE_DB_PATH=/data
LOG_LEVEL=INFO
ALLOWED_ORIGINS=https://sacredtreeofthephoenix.org,https://www.sacredtreeofthephoenix.org

## Deployment Steps:
1. Connect your GitHub repo to Railway
2. Set environment variables in Railway dashboard
3. Deploy automatically on git push
4. Get your Railway app URL (like: https://sacred-tree-backend.railway.app)
