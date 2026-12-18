import pytest
from fastapi.testclient import TestClient

from app.main import create_app
from app.settings import Settings

SECRET = "test-secret-1234567890"


@pytest.fixture
def client() -> TestClient:
    return TestClient(create_app(Settings(ai_shared_secret=SECRET, gemini_api_key=None)))
