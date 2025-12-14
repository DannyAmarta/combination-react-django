# # FROM python:3.11-slim-bookworm
# # WORKDIR /django
# # ENV PYTHONUNBUFFERED=1
# # COPY requirements.txt requirements.txt

# # RUN apt-get update && apt-get install -y gcc libpq-dev && rm -rf /var/lib/apt/lists/*

# # RUN pip3 install --no-cache-dir -r requirements.txt
# FROM python:3.11-slim-bookworm
# WORKDIR /django
# ENV PYTHONUNBUFFERED=1

# COPY requirements.txt requirements.txt
# RUN pip install --no-cache-dir -r requirements.txt

# COPY wait-for-it.sh /wait-for-it.sh
# RUN chmod +x /wait-for-it.sh
# COPY . .

# CMD ["python", "manage.py", "runserver", "0.0.0.0:8000"]


FROM python:3.11-slim

# Set environment variables
ENV PYTHONDONTWRITEBYTECODE 1
ENV PYTHONUNBUFFERED 1
ENV USE_JAZZMIN=0

# Set work directory
WORKDIR /django

# Install system dependencies
RUN apt-get update \
    && apt-get install -y --no-install-recommends \
        postgresql-client \
        netcat-traditional \
        wget \
    && rm -rf /var/lib/apt/lists/*

# Install wait-for-it script
RUN wget -O /wait-for-it.sh https://raw.githubusercontent.com/vishnubob/wait-for-it/master/wait-for-it.sh \
    && chmod +x /wait-for-it.sh

# Install Python dependencies
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy project
COPY . .

# Collect static files
RUN python manage.py collectstatic --noinput

EXPOSE 8000

# Default command (can be overridden in docker-compose)
CMD ["python", "manage.py", "runserver", "0.0.0.0:8000"]