
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useStoredState } from "../services/storage";

function NewReport() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const [, setReports] = useStoredState(
    "cleantrack_reports",
    []
  );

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

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const getLocation = () => {
    if (!navigator.geolocation) {
      setError("GPS is not supported by your browser");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setForm(prev => ({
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
      setForm(prev => ({
        ...prev,
        image: reader.result
      }));

      setError("");
    };

    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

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

    const newReport = {
      id: Date.now(),
      ...form,
      citizenId: user.id,
      citizenName: user.name,
      status: "PENDING",
      workerId: null,
      workerName: "",
      proofImage: "",
      createdAt: new Date().toLocaleString()
    };

    setReports(prevReports => [
      ...prevReports,
      newReport
    ]);

    alert("Garbage report submitted successfully!");

    navigate("/my-reports");
  };

  return (
    <div className="container py-4">

      <div className="d-flex justify-content-between mb-4 flex-wrap gap-2">
        <h3>Report Garbage</h3>

        <Link to="/citizen" className="btn btn-outline-success">
          Back to Dashboard
        </Link>
      </div>

      <div className="card border-0 shadow-sm">
        <div className="card-body p-4">

          <form onSubmit={handleSubmit}>

            <div className="mb-3">
              <label className="form-label">
                Report Title *
              </label>

              <input
                className="form-control"
                name="title"
                placeholder="Example: Garbage near main road"
                value={form.title}
                onChange={handleChange}
              />
            </div>

            <div className="mb-3">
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
              />
            </div>

            <div className="mb-3">
              <label className="form-label">
                Garbage Category *
              </label>

              <select
                className="form-select"
                name="category"
                value={form.category}
                onChange={handleChange}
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

            <div className="mb-3">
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
                />
              )}
            </div>

            <div className="mb-3">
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
            >
              Submit Report
            </button>

          </form>

        </div>
      </div>
    </div>
  );
}

export default NewReport;
