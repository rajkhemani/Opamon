FROM python:3.11-slim
WORKDIR /app
RUN apt-get update && apt-get install -y --no-install-recommends ffmpeg blender curl && rm -rf /var/lib/apt/lists/*
COPY workers/server/requirements.txt ./requirements.txt
RUN pip install --no-cache-dir -r requirements.txt
COPY workers/server/main.py ./main.py
COPY workers/blender ./workers/blender
COPY finish ./finish
EXPOSE 8000
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
