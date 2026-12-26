# Image Quality Assessment – Sai Lakshmi

**Responsible person:** Sai Lakshmi

## Responsibilities

1. Develop retinal image quality assessment using Python and OpenCV.
2. Detect blurred retinal images.
3. Check image brightness and illumination.
4. Identify glare and reflections.
5. Check whether sufficient retinal area is visible.
6. Classify images as Gradable or Ungradable.
7. Provide clear instructions when an image needs to be captured again.

## Expected Deliverables

- Image quality assessment Python code.
- Blur detection module.
- Brightness and illumination checking module.
- Glare detection module.
- Retinal coverage checking module.
- Sample test images and test results.
- Backend integration instructions.

## Expected Output

Example:

- Quality status: Gradable
- Issues: None
- Retake guidance: None

Or:

- Quality status: Ungradable
- Issues: Image is blurry
- Retake guidance: Please hold the camera steady and capture again.

## Important

Ungradable images must not be sent to the DR model for prediction. Quality assessment is not a medical diagnosis.