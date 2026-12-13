import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import { updateUser } from "../services/settingsService";
import { getUser } from "../services/userService";
import { getAuthUser } from "../services/api.js";
import {
  FaBars,
  FaEye,
  FaEyeSlash,
  FaMoon,
  FaSun,
} from "react-icons/fa";
import "../styles/Dashboard.css";
import "../styles/Settings.css";

function Settings() {
  const authUser = getAuthUser();

  const [showSidebar, setShowSidebar] = useState(true);

const [name, setName] = useState(authUser?.name || "");
const [phone, setPhone] = useState(authUser?.phone || "");
const [email, setEmail] = useState(authUser?.email || "");
const [location, setLocation] = useState("");

  const [password, setPassword] = useState("");

  const [emailNotify, setEmailNotify] = useState(false);
  const [smsNotify, setSmsNotify] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
const [showPassword, setShowPassword] =
  useState(false);

  useEffect(() => {
    if (!authUser?.id) return;
    // The login snapshot doesn't include address/eco fields — fetch the full profile.
    getUser(authUser.id)
      .then((data) => setLocation(data.address || ""))
      .catch((error) => console.error(error));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const savedDark =
      localStorage.getItem("darkMode") === "true";

    const savedEmail =
      localStorage.getItem("emailNotify") === "true";

    const savedSms =
      localStorage.getItem("smsNotify") === "true";

    setDarkMode(savedDark);
    setEmailNotify(savedEmail);
    setSmsNotify(savedSms);
  }, []);

  useEffect(() => {
    localStorage.setItem("darkMode", darkMode);
    localStorage.setItem("emailNotify", emailNotify);
    localStorage.setItem("smsNotify", smsNotify);

    if (darkMode) {
      document.body.classList.add("dark");
    } else {
      document.body.classList.remove("dark");
    }
  }, [darkMode, emailNotify, smsNotify]);

  const handleSave = async () => {
  if (password && password.length < 6) {
    alert("Password must be at least 6 characters.");
    return;
  }

  try {
    const updatedUser = {
      name,
      phone,
      email,
      address: location,
    };

    const data = await updateUser(
      authUser.id,
      updatedUser
    );

    setName(data.name);
    setPhone(data.phone);
    setEmail(data.email);
    setLocation(data.address);

    alert("Profile updated successfully!");
  } catch (error) {
    console.error(error);
    alert("Failed to update profile");
  }
};

  return (
    <div className="layout">
      {showSidebar && <Sidebar />}

      <div className="content">
        <div className="topbar settings-topbar">
  <div className="dashboard-title">
            <FaBars
              className="menu-icon"
              onClick={() =>
                setShowSidebar(!showSidebar)
              }
            />

            <h1>Settings</h1>
            </div>

<div className="dark-toggle">
  {darkMode ? <FaMoon /> : <FaSun />}

  <span>
    {darkMode ? "Dark Mode" : "Light Mode"}
  </span>

  <label className="switch">
    <input
      type="checkbox"
      checked={darkMode}
      onChange={() =>
        setDarkMode(!darkMode)
      }
    />
    <span className="slider"></span>
  </label>

          </div>
        </div>

        <div className="settings-container">

          {/* Account Settings */}
          <div className="settings-card">
            <h2>Account Settings</h2>

            <input
              type="text"
              placeholder="Enter full name"
  value={name}
  onChange={(e) => setName(e.target.value)}
              
            />

            <input
              type="text"
              placeholder="Phone Number"
              value={phone}
              onChange={(e) =>
                setPhone(e.target.value)
              }
            />
            <input
  type="email"
  placeholder="Enter your email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
/>

<input
  type="text"
  placeholder="Enter your location"
  value={location}
  onChange={(e) => setLocation(e.target.value)}
/>

            <div className="password-box">
  <input
    type={
      showPassword ? "text" : "password"
    }
    placeholder="New Password"
    value={password}
    onChange={(e) =>
      setPassword(e.target.value)
    }
  />

  <button
    type="button"
    className="eye-btn"
    onClick={() =>
      setShowPassword(
        !showPassword
      )
    }
  >
    {showPassword ? (
      <FaEyeSlash />
    ) : (
      <FaEye />
    )}
  </button>
</div>
            <button onClick={handleSave}>
              Save Changes
            </button>
          </div>

          {/* Notifications */}
          <div className="settings-card">
            <h2>Notification Preferences</h2>

            <div className="notify-item">
  <div>
    <h4>Email Notifications</h4>
    <p>
      Receive updates through email.
    </p>
  </div>

  <input
    type="checkbox"
    checked={emailNotify}
    onChange={() =>
      setEmailNotify(!emailNotify)
    }
  />
</div>

<div className="notify-item">
  <div>
    <h4>SMS Alerts</h4>
    <p>
      Receive alerts through SMS.
    </p>
  </div>

  <input
    type="checkbox"
    checked={smsNotify}
    onChange={() =>
      setSmsNotify(!smsNotify)
    }
  />
</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Settings;