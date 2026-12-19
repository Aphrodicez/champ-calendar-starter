# ใช้ตอน deploy ที่ Render เท่านั้น ในเครื่องรันด้วย uvicorn ใน venv (ดู README)
FROM python:3.12-slim
WORKDIR /app
ENV PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1
COPY requirements.txt ./
RUN pip install --no-cache-dir -r requirements.txt
COPY app ./app
# Render ส่ง PORT มาให้เอง
CMD ["sh", "-c", "uvicorn app.main:create_app --factory --host 0.0.0.0 --port ${PORT:-8000}"]
