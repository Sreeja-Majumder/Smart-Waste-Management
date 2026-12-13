import { useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import ConfirmModal from "../components/ConfirmModal";
import { FaBars } from "react-icons/fa";
import "../styles/Dashboard.css";
import { submitComplaint } from "../services/complaintService";

function ReportWaste() {
  const [showSidebar, setShowSidebar] = useState(true);
  const navigate = useNavigate();

  const [searchParams] = useSearchParams();
  const wasteType = searchParams.get("type") || "Recyclables";

  // Form state
  const [waste, setWaste] = useState(wasteType);
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [image, setImage] = useState(null);

  const [showConfirm, setShowConfirm] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  function validate() {
    if (!location.trim()) return "Please enter a location.";
    if (!description.trim()) return "Please describe the waste problem.";
    return "";
  }

  function handleReviewClick(e) {
    e.preventDefault();
    setSuccessMessage("");
    const validationError = validate();
    if (validationError) {
      setErrorMessage(validationError);
      return;
    }
    setErrorMessage("");
    setShowConfirm(true); // ask for confirmation before actually sending it
  }

  async function handleConfirmSubmit() {
    setShowConfirm(false);
    setSubmitting(true);
    setErrorMessage("");

    try {
      const result = await submitComplaint({
        binLocation: location,
        description,
        priority,
        image,
      });

      const badgeNote = result?.newBadges?.length
        ? ` You've unlocked: ${result.newBadges.join(", ")}!`
        : "";
      setSuccessMessage(
        `Report submitted successfully. +${result?.pointsAwarded ?? 20} eco-points.${badgeNote}`
      );

      setLocation("");
      setDescription("");
      setPriority("Medium");
      setImage(null);

      setTimeout(() => navigate("/dashboard/complaints"), 1200);
    } catch (error) {
      // Show the server's actual reason when we have one, instead of a generic dead end.
      setErrorMessage(
        error.message || "Something went wrong while submitting your report. Please check your connection and try again."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="layout">
      {showSidebar && <Sidebar />}

      <div className="content">
        <div className="topbar">
          <div className="dashboard-title">
            <FaBars
              className="menu-icon"
              onClick={() => setShowSidebar(!showSidebar)}
            />
            <h1>Report Waste</h1>
          </div>
        </div>

        <div className="welcome">
          <h2>Report Waste</h2>
          <p>Fill in the details to report a waste issue in your area.</p>
        </div>

        {errorMessage && <div className="form-error">{errorMessage}</div>}
        {successMessage && <div className="form-success">{successMessage}</div>}

        <form className="report-form" onSubmit={handleReviewClick}>
          <label>Waste Type</label>
          <select value={waste} onChange={(e) => setWaste(e.target.value)}>
            <option>Recyclables</option>
            <option>Organics</option>
            <option>Hazardous</option>
          </select>

          <label>Location</label>
          <input
            type="text"
            placeholder="Enter location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />

          <label>Upload Image</label>
          <input
            type="file"
            accept="image/png,image/jpeg"
            onChange={(e) => setImage(e.target.files[0])}
          />

          {image && (
            <img src={URL.createObjectURL(image)} alt="Preview" className="preview-img" />
          )}

          <label>Description</label>
          <textarea
            rows="5"
            placeholder="Describe the waste problem..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <label>Priority</label>
          <select value={priority} onChange={(e) => setPriority(e.target.value)}>
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>

          <button type="submit" className="submit-btn" disabled={submitting}>
            {submitting ? "Submitting..." : "Review & Submit"}
          </button>
        </form>
      </div>

      <ConfirmModal
        open={showConfirm}
        title="Submit this report?"
        message={`${waste} waste at "${location}" — ${priority} priority. Double-check the details before sending.`}
        confirmLabel="Yes, submit"
        onConfirm={handleConfirmSubmit}
        onCancel={() => setShowConfirm(false)}
      />
    </div>
  );
}

export default ReportWaste;
