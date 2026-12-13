import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import WasteSortingGuide from "../components/WasteSortingGuide";
import { getComplaints } from "../services/complaintService";
import { getUser, markNotificationsAsRead } from "../services/userService";
import { getAuthUser } from "../services/api.js";
import StatusBadge from "../components/StatusBadge";
import {
  FaClipboardList,
  FaClock,
  FaCheckCircle,
  FaChartBar,
  FaBook,
  FaCalendarAlt,
  FaBell,
  FaUserCircle,
  FaBars,
  FaSignOutAlt,
  FaHandPaper,
} from "react-icons/fa";

import "../styles/Dashboard.css";

function Dashboard() {
const [user, setUser] = useState(null);
const [notifications, setNotifications] = useState([]);
  const navigate = useNavigate();

  const [showSidebar, setShowSidebar] = useState(true);
  const [showMenu, setShowMenu] = useState(false);
  const [activeIcon, setActiveIcon] = useState("");
  const [showNotifications, setShowNotifications] = useState(false);
  const [selectedWaste, setSelectedWaste] = useState("");

  const [complaints, setComplaints] = useState([]);
  const authUser = getAuthUser();

  useEffect(() => {
  const fetchUser = async () => {
    if (!authUser?.id) return;
    try {
      const data = await getUser(authUser.id);

      setUser(data);
      setNotifications(data.notifications || []);

    } catch (error) {
      console.error("User fetch error:", error);
    }
  };

  fetchUser();
}, []);

 useEffect(() => {
  const fetchComplaints = async () => {
    try {
      const response = await getComplaints();

console.log("Response:", response);

setComplaints(response);}
catch (error) {
      console.error(error);
    }
  };

  fetchComplaints();
}, []);

  const totalComplaints = complaints.length;

  const pendingComplaints = complaints.filter(
    (item) => item.status === "Pending"
  ).length;

  const resolvedComplaints = complaints.filter(
    (item) => item.status === "Resolved"
  ).length;

  const inProgressComplaints = complaints.filter(
    (item) => item.status === "In Progress"
  ).length;

  const resolutionRate =
    totalComplaints === 0
      ? 0
      : Math.round(
          (resolvedComplaints / totalComplaints) * 100
        );

  const handleLogout = () => {
    alert("Logged out successfully!");
  };

  return (
    <div className="layout">
      {showSidebar && <Sidebar />}

      <div className="content">
        <div className="topbar">
          <div className="dashboard-title">
            <FaBars
              className="menu-icon"
              onClick={() =>
                setShowSidebar(!showSidebar)
              }
            />

            <h1>User Dashboard</h1>
          </div>

<div className="top-icons">

  {/* NOTIFICATION BUTTON */}
  <div className="notification-menu">

    <button
      className={`icon-btn ${
        activeIcon === "bell" ? "active" : ""
      }`}
      onClick={async () => {
  const willOpen = !showNotifications;

  setShowNotifications(willOpen);
  setShowMenu(false);
  setActiveIcon("bell");

  if (willOpen && notifications.some((n) => !n.read)) {
    try {
      const updatedNotifications =
        await markNotificationsAsRead(authUser.id);

      setNotifications(updatedNotifications);
    } catch (error) {
      console.error(
        "Error marking notifications as read:",
        error
      );
    }
  }
}}
    >
      <FaBell />

      {notifications.filter(
  (notification) => !notification.read
).length > 0 && (
  <span className="notification-count">
    {
      notifications.filter(
        (notification) => !notification.read
      ).length
    }
  </span>
)}
    </button>

    {showNotifications && (
      <div className="notification-card">

        <h3>Notifications</h3>

        {notifications.length === 0 ? (
          <p className="no-notification">
            No new notifications
          </p>
        ) : (
          notifications.map((notification, index) => (
            <div
              className="notification-item"
              key={notification._id || index}
            >
              <p>{notification.message}</p>

              <small>
                {notification.createdAt
                  ? new Date(
                      notification.createdAt
                    ).toLocaleDateString("en-GB")
                  : ""}
              </small>
            </div>
          ))
        )}

      </div>
    )}

  </div>


  {/* USER BUTTON */}
  <div className="user-menu">

    <button
      className={`icon-btn ${
        activeIcon === "user" ? "active" : ""
      }`}
      onClick={() => {
        setShowMenu(!showMenu);
        setShowNotifications(false);
        setActiveIcon("user");
      }}
    >
      <FaUserCircle />
    </button>

    {showMenu && (
      <div className="profile-card">

        <div className="profile-info">

          <FaUserCircle className="big-user" />

          <div>
            <h3>
              Hello {user?.name}!
            </h3>

            <p>
              {user?.email}
            </p>
          </div>

        </div>

        <button
          className="signout-btn"
          onClick={handleLogout}
        >
          <FaSignOutAlt />
          Sign Out
        </button>

      </div>
    )}

  </div>

</div>
        </div>

        <div className="welcome">
          <h2>
            Welcome back {user?.name}!{" "}
            <FaHandPaper
              style={{
                color: "green",
                marginLeft: "6px",
              }}
            />
          </h2>

          <p>
            Thank you for helping keep our
            environment clean and green.
          </p>
        </div>

        <div className="stats">
          <div className="card">
            <FaClipboardList size={40} />

            <h2>{totalComplaints}</h2>

            <p>Total Complaints</p>
          </div>

          <div className="card">
            <FaClock size={40} />

            <h2>{pendingComplaints}</h2>

            <p>Pending</p>
          </div>

          <div className="card">
            <FaCheckCircle size={40} />

            <h2>{resolvedComplaints}</h2>

            <p>Resolved</p>
          </div>

          <div className="card">
            <FaClock size={40} />

            <h2>{inProgressComplaints}</h2>

            <p>In Progress</p>
          </div>

          <div className="card">
            <FaChartBar size={40} />

            <h2>{user?.ecoPoints ?? 0}</h2>

            <p>Eco Points</p>
          </div>

          <div className="card">
            <FaChartBar size={40} />

            <h2>{resolutionRate}%</h2>

            <p>Resolution Rate</p>
          </div>
        </div>
                <div className="bottom-section">
          <div className="complaints-box">
            <div className="complaints-header">
              <h2>Recent Complaints</h2>

              <button
                className="view-btn"
                onClick={() => navigate("/dashboard/complaints")}
              >
                View All
              </button>
            </div>

            {complaints.map((item) => (
              <div
                className="complaint"
                key={item._id}
              >
                <div>
<h3>{item.description}</h3>

                  <p>{item.binLocation}</p>
                </div>

                <StatusBadge status={item.status} />
              </div>
            ))}
          </div>

          <div className="quick-box">
            <h2>Quick Actions</h2>

            <button
              className="quick-btn"
              onClick={() =>
                navigate("/dashboard/resources")
              }
            >
              <FaBook />
              Educational Resources
            </button>

            <button
              className="quick-btn"
              onClick={() =>
                navigate("/dashboard/events")
              }
            >
              <FaCalendarAlt />
              Event Sign-up
            </button>
          </div>
        </div>

        <WasteSortingGuide
          selectedWaste={selectedWaste}
          setSelectedWaste={
            setSelectedWaste
          }
        />

        <div className="footer-card">
          <h2>
            Together for a Cleaner Tomorrow
          </h2>

          <p>
            Your small action today can make
            a big difference tomorrow.
          </p>

          <button
            onClick={() =>
              navigate(
                `/dashboard/report?type=${selectedWaste}`
              )
            }
          >
            Report Now →
          </button>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;