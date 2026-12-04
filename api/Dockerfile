FROM python:3.12-slim

WORKDIR /app

# Install dependencies before copying code so Docker caches the pip layer
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

EXPOSE 8000

# Bind to 0.0.0.0 so requests forwarded from outside the container can reach FastAPI
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
