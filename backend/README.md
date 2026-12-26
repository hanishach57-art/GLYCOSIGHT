# GlycoSight Backend API

**Module:** Backend Integration

**Coordinator:** Haneesha (Team Lead)

## Responsibilities

1. Develop the backend using Python and FastAPI.
2. Create APIs to receive retinal images from the frontend.
3. Receive the selected eye side (Left or Right).
4. Connect the Image Quality Assessment module.
5. Send only gradable images to the DR AI Model.
6. Receive the DR model result.
7. Store screening status and results safely.
8. Return screening information to the React frontend.
9. Support clinician review and approval.

## Required API Endpoints

### 1. Upload Screening
POST `/api/v1/screenings`

Receives:
- Retinal image
- Eye side

### 2. Get Screening
GET `/api/v1/screenings/{screening_id}`

Returns:
- Screening status
- Image quality status
- DR screening result
- Doctor review status

### 3. Doctor Review
POST `/api/v1/screenings/{screening_id}/doctor-review`

Receives clinician review information.

## Workflow

1. Frontend uploads image.
2. Backend checks image quality.
3. Ungradable image → request recapture or manual review.
4. Gradable image → send to DR model.
5. Receive Refer, No Refer or Can't Tell.
6. Make result available for clinician review.
7. Return safe status information to frontend.

## Important Safety Rules

- No autonomous medical diagnosis.
- No medication prescriptions.
- Every screening result requires clinician review.
- Keep demo outputs clearly labelled as demonstrations.
