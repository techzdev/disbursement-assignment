"""
Pytest configuration and fixtures
"""
import pytest
from fastapi.testclient import TestClient
from app.main import app


@pytest.fixture(scope="session")
def test_client():
    """
    Create a test client for the FastAPI application.
    This fixture is session-scoped to avoid recreating the client for each test.
    """
    return TestClient(app)


@pytest.fixture
def client(test_client):
    """
    Provide a test client instance for each test.
    """
    return test_client
