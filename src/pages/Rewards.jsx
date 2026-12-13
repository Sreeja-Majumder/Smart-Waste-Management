import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import StatusBadge from "../components/StatusBadge";
import ConfirmModal from "../components/ConfirmModal";
import { getUser } from "../services/userService";
import { getRewards, redeemReward } from "../services/rewardService";
import { getAuthUser } from "../services/api.js";
import { FaBars, FaGift } from "react-icons/fa";
import "../styles/Dashboard.css";
import "../styles/Profile.css";

// Static catalog — the Reward model only tracks redemptions per user,
// there's no "available rewards" table in the database yet.
const CATALOG = [
  { name: "Reusable Tote Bag", cost: 100 },
  { name: "Compost Starter Kit", cost: 200 },
  { name: "Plant a Tree in Your Name", cost: 300 },
  { name: "Community Cleanup T-Shirt", cost: 400 },
];

function Rewards() {
  const [showSidebar, setShowSidebar] = useState(true);
  const [user, setUser] = useState(null);
  const [history, setHistory] = useState([]);
  const [pendingReward, setPendingReward] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const authUser = getAuthUser();

  const loadData = async () => {
    if (!authUser?.id) return;
    try {
      const [userData, rewardData] = await Promise.all([
        getUser(authUser.id),
        getRewards(authUser.id),
      ]);
      setUser(userData);
      setHistory(rewardData);
    } catch (error) {
      setErrorMessage(error.message || "Couldn't load your rewards right now.");
    }
  };

  useEffect(() => {
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function handleConfirmRedeem() {
    const reward = pendingReward;
    setPendingReward(null);
    setErrorMessage("");
    setSuccessMessage("");

    try {
      const result = await redeemReward(authUser.id, reward.name, reward.cost);
      setSuccessMessage(`Redeemed "${reward.name}"! ${result.remainingPoints} eco-points remaining.`);
      await loadData();
    } catch (error) {
      setErrorMessage(error.message || "Couldn't redeem that reward. Please try again.");
    }
  }

  const points = user?.ecoPoints ?? 0;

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
            <h1>Rewards</h1>
          </div>
        </div>

        {errorMessage && <div className="form-error">{errorMessage}</div>}
        {successMessage && <div className="form-success">{successMessage}</div>}

        <div className="points-banner">
          <div>
            <p>Your balance</p>
            <h2>{points} eco-points</h2>
          </div>
          <FaGift size={40} />
        </div>

        <div className="profile-section">
          <h2>Redeem a Reward</h2>

          <div className="reward-catalog">
            {CATALOG.map((reward) => (
              <div className="reward-catalog-card" key={reward.name}>
                <FaGift size={28} color="#1b8f3c" />
                <h3>{reward.name}</h3>
                <p className="cost">{reward.cost} points</p>
                <button
                  className="redeem-btn"
                  disabled={points < reward.cost}
                  onClick={() => setPendingReward(reward)}
                >
                  {points < reward.cost ? "Not enough points" : "Redeem"}
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="profile-section">
          <h2>Redemption History</h2>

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
              {history.length === 0 ? (
                <tr>
                  <td colSpan="4">No rewards redeemed yet</td>
                </tr>
              ) : (
                history.map((reward) => (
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

      <ConfirmModal
        open={!!pendingReward}
        title="Redeem this reward?"
        message={pendingReward ? `Spend ${pendingReward.cost} eco-points on "${pendingReward.name}"? This can't be undone.` : ""}
        confirmLabel="Yes, redeem"
        onConfirm={handleConfirmRedeem}
        onCancel={() => setPendingReward(null)}
      />
    </div>
  );
}

export default Rewards;
