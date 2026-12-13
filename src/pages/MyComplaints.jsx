import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import StatusBadge from "../components/StatusBadge";
import { FaBars } from "react-icons/fa";
import "../styles/Dashboard.css";
import { getComplaints } from "../services/complaintService";

function MyComplaints() {
  const [showSidebar, setShowSidebar] = useState(true);
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchComplaints = async () => {
      try {
        const response = await getComplaints();
        setComplaints(response);
      } catch (error) {
        setErrorMessage(
          error.message || "Couldn't load your complaints right now. Please try again in a moment."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchComplaints();
  }, []);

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
            <h1>My Complaints</h1>
          </div>
        </div>

        <div className="welcome">
          <p>Here you can see all your submitted complaints.</p>
        </div>

        {errorMessage && <div className="form-error">{errorMessage}</div>}

        <div className="complaints-box">
          {loading && <p>Loading your complaints...</p>}

          {!loading && complaints.length === 0 && !errorMessage && (
            <p>You haven't submitted any complaints yet.</p>
          )}

          {Array.isArray(complaints) &&
            complaints.map((item) => (
              <div
                className="complaint"
                key={item._id}
                onClick={() => navigate(`/dashboard/complaints/${item._id}`)}
                style={{ cursor: "pointer" }}
              >
                <div>
                  <h3>{item.description}</h3>
                  <p>{item.binLocation}</p>
                </div>

                <StatusBadge status={item.status} />
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}

export default MyComplaints;
