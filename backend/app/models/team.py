from sqlalchemy import Column, Integer, String, ForeignKey
from sqlalchemy.orm import relationship
from app.db.base_class import Base

class Team(Base):
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True, nullable=False)
    
    organization_id = Column(Integer, ForeignKey("organization.id"))
    organization = relationship("Organization", back_populates="teams")
    
    users = relationship("User", back_populates="team")
    agents = relationship("Agent", back_populates="team")
    models = relationship("AIModel", back_populates="team")
    mcp_servers = relationship("MCPServer", back_populates="team")
