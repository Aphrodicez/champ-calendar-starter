from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    """ค่าตั้งจาก environment: อ่านที่นี่ที่เดียว ห้ามใช้ os.environ ที่อื่น"""

    model_config = SettingsConfigDict(env_file="../../.env", extra="ignore")

    # รหัสลับที่ API (Nest) ต้องส่งมาใน header x-internal-secret
    ai_shared_secret: str
    # key จาก Google AI Studio: ไม่มีก็เปิดแอปได้ แต่ฟีเจอร์ AI จะตอบ 503
    gemini_api_key: str | None = None
    # ชื่อรุ่น Gemini: ถ้า Gemini ตอบ 404 แปลว่ารุ่นนี้ใช้ไม่ได้แล้ว เปลี่ยนผ่าน env GEMINI_MODEL
    gemini_model: str = "gemini-3.5-flash-lite"
