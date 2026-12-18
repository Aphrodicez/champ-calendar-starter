from tests.conftest import SECRET


def test_protected_route_rejects_missing_secret(client):
    response = client.get("/ping-protected")
    assert response.status_code == 401
    assert response.json() == {"detail": {"code": "INVALID_INTERNAL_SECRET"}}


def test_protected_route_rejects_wrong_secret(client):
    response = client.get("/ping-protected", headers={"x-internal-secret": "wrong"})
    assert response.status_code == 401


def test_protected_route_accepts_right_secret(client):
    response = client.get("/ping-protected", headers={"x-internal-secret": SECRET})
    assert response.status_code == 200
    assert response.json() == {"ok": True}
