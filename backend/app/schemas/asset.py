from pydantic import BaseModel
from typing import Optional

class AssetBase(BaseModel):
    name: str
    type: str  # 'Agent', 'Model', or 'MCP Server'
    owner: str # Team or Organization owner name

class AssetCreate(AssetBase):
    pass

class AssetResponse(BaseModel):
    id: int
    name: str
    type: str
    owner: str
    status: str
    risk: str
    cost: str

    class Config:
        from_attributes = True
