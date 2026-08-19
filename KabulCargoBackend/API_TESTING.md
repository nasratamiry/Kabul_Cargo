# API Testing Guide

## Quick Test Commands

### 1. Setup Test Environment

```bash
# Create virtual environment
python -m venv venv
venv\Scripts\activate  # Windows
source venv/bin/activate  # Linux/Mac

# Install dependencies
pip install -r requirements.txt

# Setup database
python manage.py migrate
python manage.py createsuperuser
python setup.py

# Run server
python manage.py runserver
```

### 2. Health Check

```bash
curl http://localhost:8000/api/v1/health/
```

Expected response:
```json
{
  "status": "healthy",
  "version": "1.0.0",
  "api_version": "v1"
}
```

### 3. Get Company Settings

```bash
curl http://localhost:8000/api/v1/settings/
```

### 4. News Endpoints

#### List all news (with pagination)
```bash
curl http://localhost:8000/api/v1/news/
```

#### Get homepage news (limit=3)
```bash
curl http://localhost:8000/api/v1/news/?limit=3
```

#### Search news
```bash
curl "http://localhost:8000/api/v1/news/?search=logistics"
```

#### Get specific news article
```bash
curl http://localhost:8000/api/v1/news/1/
```

### 5. Services Endpoints

```bash
# List all services
curl http://localhost:8000/api/v1/services/

# Homepage services (limit=3)
curl http://localhost:8000/api/v1/services/?limit=3

# Search services
curl "http://localhost:8000/api/v1/services/?search=freight"

# Get specific service
curl http://localhost:8000/api/v1/services/1/
```

### 6. Team Endpoints

```bash
# List all team members
curl http://localhost:8000/api/v1/team/

# Homepage team (limit=3)
curl http://localhost:8000/api/v1/team/?limit=3

# Get specific team member
curl http://localhost:8000/api/v1/team/1/
```

### 7. Partners Endpoints

```bash
# List all partners
curl http://localhost:8000/api/v1/partners/

# Homepage partners (limit=3)
curl http://localhost:8000/api/v1/partners/?limit=3

# Filter by category
curl "http://localhost:8000/api/v1/partners/?category=strategic"

# Get specific partner
curl http://localhost:8000/api/v1/partners/1/
```

### 8. Projects Endpoints

```bash
# List all projects
curl http://localhost:8000/api/v1/projects/

# Homepage projects (limit=3)
curl http://localhost:8000/api/v1/projects/?limit=3

# Filter by category
curl "http://localhost:8000/api/v1/projects/?category=air_freight"

# Search projects
curl "http://localhost:8000/api/v1/projects/?search=client"

# Get specific project
curl http://localhost:8000/api/v1/projects/1/
```

### 9. Policies Endpoints

```bash
# List all policies
curl http://localhost:8000/api/v1/policies/

# Homepage policies (limit=3)
curl http://localhost:8000/api/v1/policies/?limit=3

# Get specific policy
curl http://localhost:8000/api/v1/policies/1/
```

### 10. Gallery Endpoints

```bash
# List all gallery images
curl http://localhost:8000/api/v1/gallery/images/

# Homepage gallery (limit=3)
curl http://localhost:8000/api/v1/gallery/images/?limit=3

# Filter by category
curl "http://localhost:8000/api/v1/gallery/images/?category=warehouse"

# Get specific image
curl http://localhost:8000/api/v1/gallery/images/1/
```

### 11. Contact Form Submission

```bash
curl -X POST http://localhost:8000/api/v1/contact/ \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+1234567890",
    "company": "ABC Corporation",
    "service": 1,
    "message": "I am interested in your air freight services. Please contact me."
  }'
```

### 12. JWT Authentication

#### Obtain JWT Token
```bash
curl -X POST http://localhost:8000/api/v1/auth/token/ \
  -H "Content-Type: application/json" \
  -d '{
    "username": "admin",
    "password": "your-password"
  }'
```

Response:
```json
{
  "access": "eyJ0eXAiOiJKV1QiLCJhbGc...",
  "refresh": "eyJ0eXAiOiJKV1QiLCJhbGc..."
}
```

#### Use Access Token
```bash
curl http://localhost:8000/api/v1/contact/ \
  -H "Authorization: Bearer eyJ0eXAiOiJKV1QiLCJhbGc..."
```

#### Refresh Token
```bash
curl -X POST http://localhost:8000/api/v1/auth/token/refresh/ \
  -H "Content-Type: application/json" \
  -d '{
    "refresh": "eyJ0eXAiOiJKV1QiLCJhbGc..."
  }'
```

## Postman Collection

### Import into Postman

Create a new collection with these endpoints:

#### Environment Variables
```
base_url = http://localhost:8000
api_version = v1
access_token = (set after login)
```

#### Requests

1. **Health Check**: GET `{{base_url}}/api/{{api_version}}/health/`
2. **Settings**: GET `{{base_url}}/api/{{api_version}}/settings/`
3. **News List**: GET `{{base_url}}/api/{{api_version}}/news/`
4. **News Detail**: GET `{{base_url}}/api/{{api_version}}/news/1/`
5. **Services List**: GET `{{base_url}}/api/{{api_version}}/services/?limit=3`
6. **Contact Submit**: POST `{{base_url}}/api/{{api_version}}/contact/`
7. **Login**: POST `{{base_url}}/api/{{api_version}}/auth/token/`

## Testing with Python

```python
import requests

BASE_URL = "http://localhost:8000/api/v1"

# Health check
response = requests.get(f"{BASE_URL}/health/")
print(response.json())

# Get news with limit
response = requests.get(f"{BASE_URL}/news/?limit=3")
print(response.json())

# Submit contact form
data = {
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+1234567890",
    "company": "ABC Corp",
    "message": "Test message"
}
response = requests.post(f"{BASE_URL}/contact/", json=data)
print(response.json())

# Login and get token
credentials = {
    "username": "admin",
    "password": "your-password"
}
response = requests.post(f"{BASE_URL}/auth/token/", json=credentials)
tokens = response.json()
access_token = tokens['access']

# Use authenticated endpoint
headers = {"Authorization": f"Bearer {access_token}"}
response = requests.get(f"{BASE_URL}/contact/", headers=headers)
print(response.json())
```

## Testing Pagination

```bash
# Page 1 with 5 items per page
curl "http://localhost:8000/api/v1/news/?page=1&page_size=5"

# Page 2
curl "http://localhost:8000/api/v1/news/?page=2&page_size=5"
```

## Testing Search & Filters

```bash
# Search news by keyword
curl "http://localhost:8000/api/v1/news/?search=logistics"

# Filter projects by category
curl "http://localhost:8000/api/v1/projects/?category=air_freight"

# Combine search and filter
curl "http://localhost:8000/api/v1/projects/?category=air_freight&search=international"

# Filter partners by category
curl "http://localhost:8000/api/v1/partners/?category=strategic"

# Filter gallery by category
curl "http://localhost:8000/api/v1/gallery/images/?category=warehouse"
```

## Expected Response Formats

### List Response (Paginated)
```json
{
  "count": 25,
  "next": "http://localhost:8000/api/v1/news/?page=2",
  "previous": null,
  "results": [
    {
      "id": 1,
      "title": "News Title",
      "slug": "news-title",
      "excerpt": "Brief excerpt...",
      "featured_image": "http://localhost:8000/media/news/image.jpg",
      "published_date": "2024-01-15T10:30:00Z",
      "author_name": "John Doe",
      "status": "published",
      "created_at": "2024-01-10T08:00:00Z"
    }
  ]
}
```

### Detail Response
```json
{
  "id": 1,
  "title": "News Title",
  "slug": "news-title",
  "content": "Full content...",
  "excerpt": "Brief excerpt...",
  "featured_image": "http://localhost:8000/media/news/image.jpg",
  "published_date": "2024-01-15T10:30:00Z",
  "author": 1,
  "author_name": "John Doe",
  "author_email": "john@example.com",
  "status": "published",
  "created_at": "2024-01-10T08:00:00Z",
  "updated_at": "2024-01-12T14:20:00Z"
}
```

### Error Response
```json
{
  "detail": "Not found."
}
```

## Testing Media Upload (Admin Only)

```bash
# Upload team member photo (requires authentication)
curl -X POST http://localhost:8000/api/v1/team/ \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -F "name=John Smith" \
  -F "position=CEO" \
  -F "bio=Experienced logistics professional" \
  -F "email=john@company.com" \
  -F "phone=+1234567890" \
  -F "order=1" \
  -F "photo=@/path/to/photo.jpg"
```

## Cache Testing

```bash
# First request (cache miss) - slower
time curl "http://localhost:8000/api/v1/news/?limit=3"

# Second request (cache hit) - faster
time curl "http://localhost:8000/api/v1/news/?limit=3"

# Clear cache and test again
redis-cli FLUSHDB
```

## Admin Panel Testing

1. Navigate to: `http://localhost:8000/admin/`
2. Login with superuser credentials
3. Test CRUD operations for all models:
   - Create, Read, Update, Delete for News, Services, Team, Partners, Projects, Policies, Gallery
   - View and manage Contact Messages
   - Update Company settings

## API Documentation Testing

- **Swagger UI**: http://localhost:8000/swagger/
- **ReDoc**: http://localhost:8000/redoc/

## Common Issues & Solutions

### CORS Error
- Check `CORS_ALLOWED_ORIGINS` in settings.py
- Add your frontend domain

### 401 Unauthorized
- Token expired - refresh using `/api/v1/auth/token/refresh/`
- Invalid token - login again

### 404 Not Found
- Check endpoint URL
- Verify resource exists in database

### 500 Internal Server Error
- Check Django logs
- Verify database connection
- Check Redis connection

## Load Testing with Apache Bench

```bash
# Test 100 requests with 10 concurrent connections
ab -n 100 -c 10 http://localhost:8000/api/v1/health/

# Test with authentication
ab -n 100 -c 10 -H "Authorization: Bearer YOUR_TOKEN" http://localhost:8000/api/v1/news/
```

## Automated Testing Script

Save as `test_api.sh`:

```bash
#!/bin/bash

BASE_URL="http://localhost:8000/api/v1"

echo "Testing Health Check..."
curl -s "${BASE_URL}/health/" | python -m json.tool

echo -e "\n\nTesting News Endpoint..."
curl -s "${BASE_URL}/news/?limit=3" | python -m json.tool

echo -e "\n\nTesting Services Endpoint..."
curl -s "${BASE_URL}/services/?limit=3" | python -m json.tool

echo -e "\n\nTesting Team Endpoint..."
curl -s "${BASE_URL}/team/?limit=3" | python -m json.tool

echo -e "\n\nAll tests completed!"
```

Run: `bash test_api.sh`
