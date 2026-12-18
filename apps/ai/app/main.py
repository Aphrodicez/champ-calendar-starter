from fastapi import Depends, FastAPI

from app.security import require_internal_secret
from app.settings import Settings


def create_app(settings: Settings | None = None) -> FastAPI:
    app = FastAPI(title="ChAMP Calendar AI")
    app.state.settings = settings or Settings()

    @app.get("/health")
    def health() -> dict[str, str]:
        # ห้ามเรียก Gemini ในนี้: ใช้แค่ปลุก service
        return {"status": "ok"}

    # ตัวอย่าง route ที่ต้องมี secret: ลบทิ้งได้เมื่อทำ /parse-event ในขั้น 5
    @app.get("/ping-protected", dependencies=[Depends(require_internal_secret)])
    def ping_protected() -> dict[str, bool]:
        return {"ok": True}

    return app
