import pytest
from httpx import AsyncClient

@pytest.mark.asyncio
async def test_get_empty_assets(client: AsyncClient):
    response = await client.get("/api/v1/assets/")
    assert response.status_code == 200
    assert response.json() == []

@pytest.mark.asyncio
async def test_create_agent_asset(client: AsyncClient):
    payload = {"name": "Test Agent", "type": "Agent", "owner": "Test Team"}
    response = await client.post("/api/v1/assets/", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert data["name"] == "Test Agent"
    assert data["type"] == "Agent"
    assert data["owner"] == "Test Team"
    assert "id" in data

@pytest.mark.asyncio
async def test_create_model_asset(client: AsyncClient):
    payload = {"name": "Llama 3", "type": "Model", "owner": "AI Lab"}
    response = await client.post("/api/v1/assets/", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert data["name"] == "Llama 3"
    assert data["type"] == "Model"

@pytest.mark.asyncio
async def test_create_mcpserver_asset(client: AsyncClient):
    payload = {"name": "DB Server", "type": "MCP Server", "owner": "Infra"}
    response = await client.post("/api/v1/assets/", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert data["name"] == "DB Server"
    assert data["type"] == "MCP Server"

@pytest.mark.asyncio
async def test_create_invalid_asset(client: AsyncClient):
    payload = {"name": "Bad Asset", "type": "Unknown", "owner": "Nobody"}
    response = await client.post("/api/v1/assets/", json=payload)
    assert response.status_code == 400
    assert "Invalid asset type" in response.text

@pytest.mark.asyncio
async def test_get_populated_assets(client: AsyncClient):
    # First create an asset
    payload = {"name": "Integration Agent", "type": "Agent", "owner": "Testing Dept"}
    await client.post("/api/v1/assets/", json=payload)
    
    # Then verify it shows up in the list
    response = await client.get("/api/v1/assets/")
    assert response.status_code == 200
    data = response.json()
    assert len(data) == 1
    assert data[0]["name"] == "Integration Agent"
    assert data[0]["type"] == "Agent"
