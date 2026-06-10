from sqlalchemy import Column, Integer, String, ForeignKey, DateTime
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.db.base_class import Base

class AIModel(Base):
    __tablename__ = "aimodel"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True, nullable=False) # e.g., "GPT-4", "Claude-3"
    provider = Column(String) # e.g., "OpenAI", "Anthropic"
    version = Column(String)
    
    organization_id = Column(Integer, ForeignKey("organization.id"))
    organization = relationship("Organization", back_populates="models")
    
    team_id = Column(Integer, ForeignKey("team.id"), nullable=True)
    team = relationship("Team", back_populates="models")
    
    created_at = Column(DateTime(timezone=True), server_default=func.now())
