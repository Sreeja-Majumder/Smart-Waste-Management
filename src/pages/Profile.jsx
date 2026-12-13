import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import StatusBadge from "../components/StatusBadge";
import { getUser, uploadAvatar } from "../services/userService";
import { getRewards } from "../services/rewardService";
import { getAuthUser } from "../services/api.js";
import {
  FaBars,
  FaUserCircle,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaLeaf,
  FaTrophy,
  FaStar,
  FaCamera,
} from "react-icons/fa";

import "../styles/Dashboard.css";
import "../styles/Profile.css";

const UPLOADS_BASE_URL = (import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api").replace(/\/api$/, "");

function Profile() {
  const [showSidebar, setShowSidebar] = useState(true);
  const [user, setUser] = useState(null);
  const [rewards, setRewards] = useState([]);
  const [avatarError, setAvatarError] = useState("");
  const [uploading, setUploading] = useState(false);

  const authUser = getAuthUser();

  const loadProfile = async () => {
    if (!authUser?.id) return;
    try {
      const data = await getUser(authUser.id);
      setUser(data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    if (!authUser?.id) return;

    loadProfile();

    const fetchRewards = async () => {
      try {
        const data = await getRewards(authUser.id);
        setRewards(data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchRewards();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleAvatarChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setAvatarError("");
    setUploading(true);
    try {
      const updated = await uploadAvatar(authUser.id, file);
      setUser(updated);
    } catch (error) {
      setAvatarError(error.message || "Couldn't upload that image. Try a smaller JPG or PNG.");
    } finally {
      setUploading(false);
    }
  };

  const badges = [
    {
      id: 1,
      name: "Green Citizen",
      unlocked: user?.badges?.includes("Green Citizen"),
      icon: <FaLeaf />,
    },
    {
      id: 2,
      name: "Eco Warrior",
      unlocked: user?.badges?.includes("Eco Warrior"),
      icon: <FaTrophy />,
    },
    {
      id: 3,
      name: "Community Hero",
      unlocked: user?.badges?.includes("Community Hero"),
      icon: <FaStar />,
    },
  ];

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
            <h1>Profile</h1>
          </div>
        </div>

        {avatarError && <div className="form-error">{avatarError}</div>}

        <div className="profile-card-box">
          <div className="avatar-upload">
            {user?.avatar ? (
              <img src={`${UPLOADS_BASE_URL}/uploads/${user.avatar}`} alt="Profile" />
            ) : (
              <FaUserCircle className="profile-avatar" />
            )}
            <label className="avatar-edit-btn" title={uploading ? "Uploading..." : "Change photo"}>
              <FaCamera />
              <input
                type="file"
                accept="image/png,image/jpeg"
                disabled={uploading}
                onChange={handleAvatarChange}
              />
            </label>
          </div>

          <div>
            <h2>{user?.name}</h2>

            <p>
              <FaEnvelope className="info-icon" />
              {user?.email}
            </p>

            <p>
              <FaPhone className="info-icon" />
              {user?.phone}
            </p>

            <p>
              <FaMapMarkerAlt className="info-icon" />
              {user?.address}
            </p>
          </div>
        </div>

        <div className="profile-stats">
          <div className="stat-card">
            <h2>{user?.totalReports}</h2>
            <p>Total Reports Filed</p>
          </div>

          <div className="stat-card">
            <h2>{user?.eventsAttended}</h2>
            <p>Events Attended</p>
          </div>

          <div className="stat-card">
            <h2>{user?.ecoPoints}</h2>
            <p>Eco Points</p>
          </div>
        </div>

        <div className="profile-section">
          <h2>Eco Badges</h2>

          <div className="badge-grid">
            {badges.map((badge) => (
              <div
                key={badge.id}
                className={
                  badge.unlocked
                    ? "badge-card unlocked"
                    : "badge-card locked"
                }
              >
                {badge.icon}
                <h3>{badge.name}</h3>
              </div>
            ))}
          </div>
        </div>

        <div className="profile-section">
          <h2>Rewards History</h2>

          <table className="reward-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Reward</th>
                <th>Points Used</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {rewards.length === 0 ? (
                <tr>
                  <td colSpan="4">No rewards redeemed yet</td>
                </tr>
              ) : (
                rewards.map((reward) => (
                  <tr key={reward._id}>
                    <td>{new Date(reward.redeemedDate).toLocaleDateString("en-GB")}</td>
                    <td>{reward.rewardName}</td>
                    <td>{reward.pointsUsed}</td>
                    <td>
                      <StatusBadge status={reward.status} />
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Profile;
