import { uploadScreening } from "./services/api";
import { useState } from "react";
import "./App.css";
import "./PatientDashboard.css";

function App() {
  const [page, setPage] = useState("home");
  const [role, setRole] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [patient, setPatient] = useState({
    name: "",
    email: "",
    age: "",
    phone: ""
  });

  const [eye, setEye] = useState("Left");
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [reviewed, setReviewed] = useState(false);
  const [error, setError] = useState("");
  const [screeningResult, setScreeningResult] = useState(null);
const [uploading, setUploading] = useState(false);
  const navigate = (nextPage) => {
    setPage(nextPage);
    setError("");
  };

  const logout = () => {
    setRole("");
    setPassword("");
    setPage("home");
    setError("");
  };

  const login = (selectedRole) => {
    if (!email.trim() || !password.trim()) {
      setError("Please enter your email and password.");
      return;
    }
  const handleScreeningUpload = async () => {
  if (!file) {
    setError("Please select a retinal image first.");
    return;
  }

  try {
    setUploading(true);
    setError("");

    const result = await uploadScreening(
      file,
      eye.toLowerCase()
    );

    setScreeningResult(result);
    setSubmitted(true);
    setReviewed(false);

  } catch (err) {
    setError(err.message || "Upload failed.");
  } finally {
    setUploading(false);
  }
};
    setRole(selectedRole);

    if (selectedRole === "patient") {
      setPatient((old) => ({
        ...old,
        email: email
      }));
      setPage("dashboard");
    } else {
      setPage("doctor");
    }

    setError("");
  };

  const register = (e) => {
    e.preventDefault();

    if (!patient.name.trim() || !patient.email.trim()) {
      setError("Please enter your name and email.");
      return;
    }

    setEmail(patient.email);
    setRole("patient");
    setPage("dashboard");
    setError("");
  };

  const selectImage = (e) => {
    const selected = e.target.files?.[0];

    if (!selected) return;

    if (!selected.type.startsWith("image/")) {
      setError("Please select a valid image file.");
      return;
    }

    if (selected.size > 10 * 1024 * 1024) {
      setError("Image size must be below 10 MB.");
      return;
    }

    if (preview) URL.revokeObjectURL(preview);

    setFile(selected);
    setPreview(URL.createObjectURL(selected));
    setSubmitted(false);
    setReviewed(false);
    setError("");
  };


const submitImage = async (e) => {
  e.preventDefault();

  if (!file) {
    setError("Please select a retinal image.");
    return;
  }

  try {
    setUploading(true);
    setError("");

    const result = await uploadScreening(
      file,
      eye.toLowerCase()
    );

    setScreeningResult(result);
    setSubmitted(true);
    setReviewed(false);
    setPage("status");

  } catch (err) {
    setError(err.message || "Upload failed.");
  } finally {
    setUploading(false);
  }
};


  return (
    <div className="app">

      {/* HOME PAGE */}
      {page === "home" && (
        <div className="home-page">
          <nav className="navbar">
            <h2>◉ GlycoSight</h2>

            <div>
              <button onClick={() => navigate("login")}>
                Login
              </button>

              <button onClick={() => navigate("register")}>
                Register
              </button>
            </div>
          </nav>

          <section className="hero">
            <div>
              <span className="eyebrow">
                AI-ASSISTED RETINAL SCREENING
              </span>

              <h1>
                Supporting healthier vision through
                <span> intelligent screening.</span>
              </h1>

              <p>
                GlycoSight is a retinal screening-support
                platform designed to connect patients,
                image screening and clinician review.
              </p>

              <button onClick={() => navigate("login")}>
                Get Started →
              </button>
            </div>

            <div className="hero-visual">👁️</div>
          </section>

          <section className="features">
            <div>
              <h3>Image Submission</h3>
              <p>Submit retinal fundus images.</p>
            </div>

            <div>
              <h3>Image Quality</h3>
              <p>Support image quality assessment.</p>
            </div>

            <div>
              <h3>Clinical Review</h3>
              <p>Keep clinicians involved in screening.</p>
            </div>
          </section>

          <footer>
            GlycoSight | Screening support, not diagnosis.
          </footer>
        </div>
      )}

      {/* LOGIN PAGE */}
      {page === "login" && (
        <div className="auth-container">
          <div className="auth-card">
            <h1>Welcome to GlycoSight</h1>
            <p>Login to continue</p>

            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            {error && <p className="error">{error}</p>}

            <button onClick={() => login("patient")}>
              Login as Patient
            </button>

            <button
              className="secondary-button"
              onClick={() => login("doctor")}
            >
              Login as Doctor
            </button>

            <p>
              New patient?{" "}
              <span onClick={() => navigate("register")}>
                Register here
              </span>
            </p>

            <button
              className="back-button"
              onClick={() => navigate("home")}
            >
              Back to Home
            </button>
          </div>
        </div>
      )}

      {/* REGISTRATION PAGE */}
      {page === "register" && (
        <div className="auth-container">
          <form className="auth-card" onSubmit={register}>
            <h1>Patient Registration</h1>
            <p>Create your profile</p>

            <label>Full Name</label>
            <input
              value={patient.name}
              onChange={(e) =>
                setPatient({ ...patient, name: e.target.value })
              }
              placeholder="Enter your name"
              required
            />

            <label>Email</label>
            <input
              type="email"
              value={patient.email}
              onChange={(e) =>
                setPatient({ ...patient, email: e.target.value })
              }
              placeholder="Enter your email"
              required
            />

            <label>Age</label>
            <input
              type="number"
              min="1"
              max="120"
              value={patient.age}
              onChange={(e) =>
                setPatient({ ...patient, age: e.target.value })
              }
              placeholder="Enter your age"
            />

            <label>Phone</label>
            <input
              type="tel"
              value={patient.phone}
              onChange={(e) =>
                setPatient({ ...patient, phone: e.target.value })
              }
              placeholder="Enter phone number"
            />

            {error && <p className="error">{error}</p>}

            <button type="submit">
              Create Profile
            </button>

            <button
              type="button"
              className="back-button"
              onClick={() => navigate("home")}
            >
              Back
            </button>
          </form>
        </div>
      )}

      {/* PATIENT DASHBOARD */}
      {page === "dashboard" && role === "patient" && (
        <div className="patient-layout">
          <aside className="patient-sidebar">
            <h2>◉ GlycoSight</h2>

            <p className="sidebar-label">PATIENT PORTAL</p>

            <button
              className="menu-active"
              onClick={() => navigate("dashboard")}
            >
              Overview
            </button>

            <button
              className="menu-item"
              onClick={() => navigate("profile")}
            >
              My Profile
            </button>

            <button
              className="menu-item"
              onClick={() => navigate("upload")}
            >
              New Screening
            </button>

            <button
              className="menu-item"
              onClick={() => navigate("status")}
            >
              Screening History
            </button>

            <button
              className="menu-item"
              onClick={() => navigate("emergency")}
            >
              Emergency Help
            </button>

            <button className="patient-logout" onClick={logout}>
              Logout
            </button>
          </aside>

          <main className="patient-main">
            <header className="patient-header">
              <div>
                <h1>Patient Overview</h1>
                <p>Welcome back, {patient.name || "Patient"}!</p>
              </div>

              <div className="patient-avatar">
                {(patient.name || "P").charAt(0).toUpperCase()}
              </div>
            </header>

            <section className="welcome-panel">
              <div>
                <span>YOUR EYE HEALTH JOURNEY</span>

                <h2>
                  Take a step towards healthier vision.
                </h2>

                <p>
                  Submit your retinal image and follow
                  your screening progress.
                </p>

                <button onClick={() => navigate("upload")}>
                  Start New Screening →
                </button>
              </div>

              <div className="welcome-eye">👁️</div>
            </section>

            <section className="patient-stats">
              <div className="patient-stat">
                <span>Profile</span>
                <h2>
                  {patient.name ? "Completed" : "Pending"}
                </h2>
              </div>

              <div className="patient-stat">
                <span>Image Submission</span>
                <h2>{submitted ? "Submitted" : "Pending"}</h2>
              </div>

              <div className="patient-stat">
                <span>Clinical Review</span>
                <h2>{reviewed ? "Reviewed" : "Awaiting review"}</h2>
              </div>
            </section>

            <section className="patient-section">
              <h2>Quick Actions</h2>

              <div className="patient-actions">
                <button onClick={() => navigate("profile")}>
                  <strong>My Profile</strong>
                  <span>Manage personal details →</span>
                </button>

                <button onClick={() => navigate("upload")}>
                  <strong>Upload Retinal Image</strong>
                  <span>Submit a new image →</span>
                </button>

                <button onClick={() => navigate("status")}>
                  <strong>Screening History</strong>
                  <span>Check submission status →</span>
                </button>

                <button onClick={() => navigate("emergency")}>
                  <strong>Emergency Help</strong>
                  <span>Urgent care guidance →</span>
                </button>
              </div>
            </section>

            <div className="patient-disclaimer">
              GlycoSight provides screening support, not a diagnosis.
              A qualified clinician must review results.
            </div>
          </main>
        </div>
      )}

      {/* PROFILE PAGE */}
      {page === "profile" && (
        <div className="content-page">
          <h1>My Profile</h1>

          <div className="content-card">
            <p><strong>Name:</strong> {patient.name || "Not provided"}</p>
            <p><strong>Email:</strong> {patient.email || "Not provided"}</p>
            <p><strong>Age:</strong> {patient.age || "Not provided"}</p>
            <p><strong>Phone:</strong> {patient.phone || "Not provided"}</p>
          </div>

          <button onClick={() => navigate("dashboard")}>
            Back to Dashboard
          </button>
        </div>
      )}

      {/* IMAGE UPLOAD PAGE */}
      {page === "upload" && (
        <div className="content-page">
          <div className="content-card">
            <h1>Retinal Image Submission</h1>

            <p>
              Upload a retinal fundus image for the screening workflow.
            </p>

            <form onSubmit={submitImage}>
              <label>Select Eye</label>

              <select
                value={eye}
                onChange={(e) => setEye(e.target.value)}
              >
                <option value="Left">Left Eye</option>
                <option value="Right">Right Eye</option>
              </select>

              <label>Select Retinal Image</label>

              <input
                type="file"
                accept="image/*"
                onChange={selectImage}
              />

              {preview && (
                <div className="image-preview">
                  <img src={preview} alt="Retinal image preview" />
                  <p>{file?.name}</p>
                </div>
              )}

              {error && <p className="error">{error}</p>}

              <button type="submit">
                Submit Image
              </button>
            </form>
          </div>

          <button
            className="back-button"
            onClick={() => navigate("dashboard")}
          >
            Back to Dashboard
          </button>
        </div>
      )}

      {/* SCREENING STATUS */}
      {page === "status" && (
        <div className="content-page">
          <h1>Screening Status</h1>

          <div className="content-card">
            <p><strong>Patient:</strong> {patient.name || patient.email}</p>
            <p><strong>Image:</strong> {file?.name || "No image submitted"}</p>
            <p><strong>Eye:</strong> {eye}</p>
            <p>
              <strong>Submission:</strong>{" "}
              {submitted ? "Submitted" : "Pending"}
            </p>
            <p>
              <strong>Clinical Review:</strong>{" "}
              {reviewed ? "Reviewed" : "Awaiting review"}
            </p>

            <p className="notice">
              No actual AI prediction has been generated.
              This is a frontend demonstration.
            </p>
          </div>

          <button onClick={() => navigate("dashboard")}>
            Back to Dashboard
          </button>
        </div>
      )}

      {/* EMERGENCY PAGE */}
      {page === "emergency" && (
        <div className="content-page">
          <div className="content-card emergency-card">
            <h1>Urgent Eye Care Guidance</h1>

            <p>
              Sudden vision loss, severe eye pain, sudden flashes
              or a sudden increase in floaters may need urgent
              medical assessment.
            </p>

            <h3>What should you do?</h3>

            <ul>
              <li>Seek immediate medical attention.</li>
              <li>Contact an eye-care professional or emergency service.</li>
              <li>Do not wait for an AI screening result.</li>
              <li>Do not use this application as an emergency diagnosis.</li>
            </ul>
          </div>

          <button onClick={() => navigate("dashboard")}>
            Back to Dashboard
          </button>
        </div>
      )}

      {/* DOCTOR DASHBOARD */}
      {page === "doctor" && role === "doctor" && (
        <div className="content-page">
          <h1>Doctor Dashboard</h1>

          <div className="content-card">
            <h2>Patient Submission</h2>

            {submitted ? (
              <>
                <p><strong>Patient:</strong> {patient.name || patient.email}</p>
                <p><strong>Eye:</strong> {eye}</p>
                <p><strong>Image:</strong> {file?.name}</p>

                {preview && (
                  <img
                    className="doctor-image"
                    src={preview}
                    alt="Patient retinal image"
                  />
                )}

                <p>
                  <strong>Review:</strong>{" "}
                  {reviewed ? "Reviewed" : "Awaiting review"}
                </p>

                <button
                  disabled={reviewed}
                  onClick={() => setReviewed(true)}
                >
                  {reviewed ? "Reviewed" : "Mark as Reviewed"}
                </button>
              </>
            ) : (
              <p>No patient submissions available.</p>
            )}
          </div>

          <button onClick={logout}>
            Logout
          </button>
        </div>
      )}

    </div>
  );
}

export default App;
