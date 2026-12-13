import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import StatusBadge from "../components/StatusBadge";
import { FaBars, FaArrowLeft } from "react-icons/fa";
import "../styles/Dashboard.css";
import { getComplaintById } from "../services/complaintService";

const UPLOADS_BASE_URL = (import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api").replace(/\/api$/, "");

function ComplaintDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [showSidebar, setShowSidebar] = useState(true);
  const [complaint, setComplaint] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchComplaint = async () => {
      try {
        const data = await getComplaintById(id);
        setComplaint(data);
      } catch (error) {
        setErrorMessage(error.message || "Couldn't find that complaint.");
      } finally {
        setLoading(false);
      }
    };

    fetchComplaint();
  }, [id]);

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
            <h1>Complaint Details</h1>
          </div>
        </div>

        <span className="back-link" onClick={() => navigate("/dashboard/complaints")}>
          <FaArrowLeft /> Back to My Complaints
        </span>

        {loading && <p>Loading...</p>}
        {errorMessage && <div className="form-error">{errorMessage}</div>}

        {complaint && (
          <div className="detail-card">
            <div className="detail-row">
              <span>Status</span>
              <StatusBadge status={complaint.status} />
            </div>
            <div className="detail-row">
              <span>Bin Location</span>
              <span>{complaint.binLocation}</span>
            </div>
            <div className="detail-row">
              <span>Priority</span>
              <span>{complaint.priority}</span>
            </div>
            <div className="detail-row">
              <span>Submitted</span>
              <span>{new Date(complaint.createdAt).toLocaleString("en-GB")}</span>
            </div>
            <div className="detail-row">
              <span>Description</span>
              <span>{complaint.description}</span>
            </div>

            {complaint.photo && (
              <img
                className="detail-photo"
                src={`${UPLOADS_BASE_URL}/uploads/${complaint.photo}`}
                alt="Reported waste"
              />
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default ComplaintDetails;
