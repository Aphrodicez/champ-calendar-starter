import secrets
from typing import Annotated

from fastapi import Depends, Header, HTTPException, Request

from app.settings import Settings


def get_settings(request: Request) -> Settings:
    return request.app.state.settings


def require_internal_secret(
    settings: Annotated[Settings, Depends(get_settings)],
    x_internal_secret: Annotated[str | None, Header()] = None,
) -> None:
    """ให้เฉพาะ API ของเราเรียกได้ คนนอกที่รู้ URL ก็เรียกไม่ได้"""
    if x_internal_secret is None or not secrets.compare_digest(
        x_internal_secret, settings.ai_shared_secret
    ):
        raise HTTPException(status_code=401, detail={"code": "INVALID_INTERNAL_SECRET"})
