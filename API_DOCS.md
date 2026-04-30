# API Documentation

## Base URL
http://localhost:5000

---

## Endpoint: Get Live Content

### URL
GET /content/live/:teacherId

### Description
Returns currently active content for a teacher based on:
- approval status
- time window (start_time and end_time)
- rotation logic using duration

---

### Example Request
GET http://localhost:5000/content/live/1

---

### Example Response
```json
{
  "id": 1,
  "teacherId": 1,
  "subject": "maths",
  "title": "Algebra",
  "status": "approved"
}

## Edge Cases

 No content available  
If there is no approved content for the given teacher or the content is outside the scheduled time window, the API returns:
```json
{
  "message": "No content available"
}