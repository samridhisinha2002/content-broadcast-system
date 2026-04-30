# Content Broadcasting System 

## Overview
This is a simplified backend implementation of a content broadcasting system.

Due to limited time, I focused on implementing the most critical part:
- Public API for fetching live content
- Scheduling and rotation logic

## API

GET /content/live/:teacherId

This API:
- Filters approved content
- Checks active time window
- Rotates content based on duration

## Scheduling Logic

Each content has a duration.
The system:
1. Filters active content
2. Calculates total rotation time
3. Uses current time (modulo) to determine which content to show

## Future Improvements

- JWT Authentication
- Role-based access (Teacher / Principal)
- File upload system
- Approval workflow
- Database integration