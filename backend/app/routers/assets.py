from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from typing import List

from app.db.session import get_db
from app.models.agent import Agent
from app.models.aimodel import AIModel
from app.models.mcpserver import MCPServer
from app.schemas.asset import AssetCreate, AssetResponse

router = APIRouter()

@router.get("/", response_model=List[AssetResponse])
async def get_assets(db: AsyncSession = Depends(get_db)):
    agents = await db.execute(select(Agent))
    models = await db.execute(select(AIModel))
    servers = await db.execute(select(MCPServer))
    
    results = []
    
    for a in agents.scalars().all():
        results.append(AssetResponse(
            id=a.id,
            name=a.name,
            type="Agent",
            owner="Customer Service", # Hardcoded owner for simplicity
            status=a.status,
            risk="Low" if a.risk_score < 0.3 else "Medium" if a.risk_score < 0.7 else "High",
            cost="$120"
        ))
        
    for m in models.scalars().all():
        results.append(AssetResponse(
            id=m.id + 10000, # Fake ID to avoid collisions in frontend
            name=m.name,
            type="Model",
            owner="Engineering",
            status="active",
            risk="Medium",
            cost="$450"
        ))
        
    for s in servers.scalars().all():
        results.append(AssetResponse(
            id=s.id + 20000,
            name=s.name,
            type="MCP Server",
            owner="Infrastructure",
            status=s.status,
            risk="Low",
            cost="$80"
        ))
        
    return results

@router.post("/", response_model=AssetResponse)
async def create_asset(asset: AssetCreate, db: AsyncSession = Depends(get_db)):
    if asset.type == "Agent":
        db_obj = Agent(name=asset.name, type="Task-Specific", status="active", risk_score=0.1)
    elif asset.type == "Model":
        db_obj = AIModel(name=asset.name, provider="Local", version="1.0")
    elif asset.type == "MCP Server":
        db_obj = MCPServer(name=asset.name, url="http://localhost", status="active")
    else:
        raise HTTPException(status_code=400, detail="Invalid asset type")
        
    db.add(db_obj)
    await db.commit()
    await db.refresh(db_obj)
    
    return AssetResponse(
        id=db_obj.id,
        name=asset.name,
        type=asset.type,
        owner=asset.owner,
        status="active",
        risk="Low",
        cost="$0"
    )

@router.delete("/{asset_id}")
async def delete_asset(asset_id: int, db: AsyncSession = Depends(get_db)):
    if asset_id >= 20000:
        real_id = asset_id - 20000
        obj = await db.get(MCPServer, real_id)
    elif asset_id >= 10000:
        real_id = asset_id - 10000
        obj = await db.get(AIModel, real_id)
    else:
        obj = await db.get(Agent, asset_id)
        
    if not obj:
        raise HTTPException(status_code=404, detail="Asset not found")
        
    await db.delete(obj)
    await db.commit()
    return {"message": "Asset deleted"}
