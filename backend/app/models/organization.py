from sqlalchemy import Column, Integer, String, DateTime
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.db.base_class import Base

class Organization(Base):
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, unique=True, index=True, nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

    users = relationship("User", back_populates="organization")
    teams = relationship("Team", back_populates="organization")
    agents = relationship("Agent", back_populates="organization")
    models = relationship("AIModel", back_populates="organization")
    mcp_servers = relationship("MCPServer", back_populates="organization")
