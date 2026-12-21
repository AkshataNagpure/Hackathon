
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";
import EcoPageLayout from "../components/EcoPageLayout";

function NewReport() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "",
    address: "",
    latitude: "",
    longitude: "",
    image: ""
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  // Capture GPS location
  const getLocation = () => {
    if (!navigator.geolocation) {
      setError("GPS is not supported by your browser");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setForm((prev) => ({
          ...prev,
          latitude: position.coords.latitude,
          longitude: position.coords.longitude
        }));

        setError("");
      },
      () => {
        setError(
          "Unable to access location. Allow location permission."
        );
      }
    );
  };

  // Select garbage photograph
  const handleImage = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select an image");
      e.target.value = "";
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setError("Image must be smaller than 2 MB");
      e.target.value = "";
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {
      setForm((prev) => ({
        ...prev,
        image: reader.result
      }));

      setError("");
    };

    reader.readAsDataURL(file);
  };

  // Submit complaint to Spring Boot
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (
      !form.title.trim() ||
      !form.description.trim() ||
      !form.category ||
      !form.address.trim()
    ) {
      setError("Please complete all required fields");
      return;
    }

    if (!user) {
      setError("Please login before submitting a report");
      return;
    }

    try {
      setLoading(true);

      const complaintData = {
        title: form.title.trim(),
        description: form.description.trim(),
        category: form.category,
        address: form.address.trim(),
        latitude: form.latitude === ""
          ? null
          : Number(form.latitude),
        longitude: form.longitude === ""
          ? null
          : Number(form.longitude),
        image: form.image || null
      };

      await api.post("/complaints", complaintData);

      alert("Garbage report submitted successfully!");

      navigate("/my-reports");

    } catch (err) {
      console.error("Complaint submission error:", err);

      setError(
        err.response?.data?.message ||
        err.response?.data?.error ||
        "Failed to submit complaint. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <EcoPageLayout>
      <div className="container py-4">

      <div className="d-flex justify-content-between mb-4 flex-wrap gap-2">
        <div>
          <span className="eco-page-kicker">MAKE A DIFFERENCE</span>
          <h3 className="mb-1">Share a community concern</h3>
          <p className="text-muted mb-0">A few details help the right team find and care for this place.</p>
        </div>

        <Link to="/citizen" className="btn btn-outline-success">
          Back to Dashboard
        </Link>
      </div>

      <div className="card border-0 shadow-sm">
        <div className="card-body p-4 p-md-5">

          <form onSubmit={handleSubmit}>

            <div className="mb-4">
              <label className="form-label">
                Report Title *
              </label>

              <input
                className="form-control"
                name="title"
                placeholder="Example: Garbage near main road"
                value={form.title}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-4">
              <label className="form-label">
                Description *
              </label>

              <textarea
                className="form-control"
                rows="4"
                name="description"
                placeholder="Describe the garbage problem..."
                value={form.description}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-4">
              <label className="form-label">
                Garbage Category *
              </label>

              <select
                className="form-select"
                name="category"
                value={form.category}
                onChange={handleChange}
                required
              >
                <option value="">Select Category</option>
                <option value="Household Waste">Household Waste</option>
                <option value="Plastic Waste">Plastic Waste</option>
                <option value="Construction Waste">Construction Waste</option>
                <option value="Industrial Waste">Industrial Waste</option>
                <option value="Street Garbage">Street Garbage</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="mb-4">
              <label className="form-label">
                Garbage Photograph
              </label>

              <input
                type="file"
                accept="image/*"
                className="form-control"
                onChange={handleImage}
              />

              {form.image && (
                <img
                  src={form.image}
                  alt="Garbage preview"
                  className="report-preview mt-3"
                  style={{
                    maxWidth: "250px",
                    maxHeight: "200px",
                    objectFit: "cover"
                  }}
                />
              )}
            </div>

            <div className="mb-4">
              <label className="form-label">
                Address *
              </label>

              <textarea
                className="form-control"
                name="address"
                rows="2"
                placeholder="Enter garbage location"
                value={form.address}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">

              <button
                type="button"
                className="btn btn-outline-success"
                onClick={getLocation}
              >
                Capture My GPS Location
              </button>

              {form.latitude !== "" && form.longitude !== "" && (
                <div className="mt-3">

                  <p className="text-success">
                    GPS location captured successfully!
                  </p>

                  <p>
                    <strong>Latitude:</strong> {form.latitude}
                    <br />
                    <strong>Longitude:</strong> {form.longitude}
                  </p>

                  <a
                    href={`https://www.google.com/maps?q=${form.latitude},${form.longitude}`}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-outline-primary btn-sm"
                  >
                    View Location on Google Maps
                  </a>

                </div>
              )}

            </div>

            {error && (
              <div className="alert alert-danger">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="btn btn-success w-100"
              disabled={loading}
            >
              {loading ? "Submitting..." : "Submit Report"}
            </button>

          </form>

        </div>
      </div>
      </div>
    </EcoPageLayout>
  );
}

export default NewReport;
