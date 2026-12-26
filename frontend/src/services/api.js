
const API_BASE_URL = "http://localhost:8000/api/v1";

// Temporary mock mode until the backend is ready.
const MOCK_MODE = true;

export async function uploadScreening(image, eyeSide) {
  if (!image) {
    throw new Error("Please select a retinal image.");
  }

  if (!["left", "right"].includes(eyeSide)) {
    throw new Error("Please select left or right eye.");
  }

  if (MOCK_MODE) {
    return {
      screening_id: "GS-DEMO-001",
      status: "processing",
      image_quality: {
        status: "not_run"
      },
      dr_screening: {
        status: "not_run"
      },
      doctor_review: {
        status: "pending"
      },
      demo: true
    };
  }

  const formData = new FormData();
  formData.append("image", image);
  formData.append("eye_side", eyeSide);

  const response = await fetch(
    `${API_BASE_URL}/screenings`,
    {
      method: "POST",
      body: formData
    }
  );

  if (!response.ok) {
    throw new Error("Screening upload failed.");
  }

  return response.json();
}

export async function getScreening(screeningId) {
  const response = await fetch(
    `${API_BASE_URL}/screenings/${encodeURIComponent(screeningId)}`
  );

  if (!response.ok) {
    throw new Error("Could not retrieve screening.");
  }

  return response.json();
}
