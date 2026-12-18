def test_health_needs_no_secret(client):
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json() == {"status": "ok"}


def test_app_starts_without_gemini_key(client):
    # client fixture สร้างแอปโดยไม่มี GEMINI_API_KEY
    assert client.get("/health").status_code == 200
