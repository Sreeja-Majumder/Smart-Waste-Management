import { NavLink } from "react-router-dom";
import {
  FaTachometerAlt,
  FaTrash,
  FaClipboardList,
  FaUser,
  FaCog,
  FaGift
} from "react-icons/fa";

function Sidebar() {
  return (
    <div className="sidebar">
      <h2>Smart Waste Management</h2>

      <NavLink
  to="/dashboard"
  className={({ isActive }) =>
    isActive ? "menu-link active" : "menu-link"
  }
>
  <FaTachometerAlt />
  Dashboard
</NavLink>

      <NavLink
  to="/dashboard/report"
  className={({ isActive }) =>
    isActive ? "menu-link active" : "menu-link"
  }
>
  <FaTrash />
  Report Waste
</NavLink>
     <NavLink
  to="/dashboard/complaints"
  className={({ isActive }) =>
    isActive ? "menu-link active" : "menu-link"
  }
>
  <FaClipboardList />
  My Complaints
</NavLink>
      <NavLink
  to="/dashboard/profile"
  className={({ isActive }) =>
    isActive ? "menu-link active" : "menu-link"
  }
>
  <FaUser />
  Profile
</NavLink>

      <NavLink
  to="/dashboard/rewards"
  className={({ isActive }) =>
    isActive ? "menu-link active" : "menu-link"
  }
>
  <FaGift />
  Rewards
</NavLink>

    <NavLink
  to="/dashboard/settings"
  className={({ isActive }) =>
    isActive ? "menu-link active" : "menu-link"
  }
>
  <FaCog />
  Settings
</NavLink>
    </div>
  );
}

export default Sidebar;