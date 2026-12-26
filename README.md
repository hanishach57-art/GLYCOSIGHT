# GlycoSight
### AI-Assisted Diabetic Retinopathy Screening and Clinical Review Platform

**Team:** Falcons  
**Institution:** Dhanekula Institute of Engineering and Technology (DIET)  
**Team Lead:** Haneesha Chimuturi  
**Competition:** MediQuest AI 2027

## 1. Project Overview

GlycoSight aims to support diabetic retinopathy screening through retinal image quality assessment, AI-assisted screening and clinician review.

The platform is designed to support screening workflows in clinics and rural eye-screening camps.

## 2. Main Workflow

1. Patient registration and screening.
2. Retinal image upload or capture.
3. Image quality assessment.
4. Ungradable images receive recapture guidance.
5. Gradable images proceed to DR model screening.
6. Screening output: Refer, No Refer or Can't Tell.
7. Clinician reviews the output and approves referral guidance.

## 3. Technology Stack

- Frontend: React.js
- Backend: Python and FastAPI
- Image Processing: OpenCV
- AI Model: Python and PyTorch/TensorFlow (to be finalized)
- Database: To be finalized
- Version Control: Git and GitHub

## 4. Team Responsibilities

| Member | Responsibility |
|---|---|
| Haneesha | Team Lead, Frontend and Integration |
| Ashok | DR AI Model |
| Sai Lakshmi | Image Quality Assessment |
| Divya | Telugu/English Companion and Safety |

## 5. Repository Structure

- frontend/ – React application
- backend/ – API services
- ai-model/ – DR model development
- image-quality/ – Retinal image quality assessment
- companion/ – Multilingual patient guidance
- documentation/ – Technical documentation

## 6. Medical Safety

- This project is intended to support screening, not replace an eye specialist.
- AI outputs are not final medical diagnoses.
- Every screening result requires clinician review.
- No medication prescriptions or treatment changes are generated.
- Emergency symptoms require immediate medical attention.

## 7. Development Status

The frontend is under development. Backend, AI model and image quality modules are being developed and integrated.

**Important:** Any mock or demonstration output must be labelled "DEMO – NOT A REAL AI PREDICTION."
