import { Outlet, Link } from "react-router-dom";
import colors from "../theme/colors";
function MainLayout() {
  return (
    <div className="min-h-screen bg-gray-100">

    <nav
  className="shadow-lg"
  style={{ backgroundColor: colors.primary }}
>
  <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center px-8 py-5">

    <h1
      className="text-3xl font-bold"
      style={{ color: colors.white }}
    >
      ♻️ Smart Waste Management
    </h1>

    <div className="flex gap-8 mt-4 md:mt-0">

      <Link
        to="/schedule"
        className="transition duration-300"
        style={{ color: colors.white }}
      >
        Schedule
      </Link>

      <Link
        to="/schedule/collection"
        className="transition duration-300"
        style={{ color: colors.white }}
      >
        Collection
      </Link>

      <Link
        to="/schedule/analytics"
        className="transition duration-300"
        style={{ color: colors.white }}
      >
        Analytics
      </Link>

      <Link
        to="/schedule/reports"
        className="transition duration-300"
        style={{ color: colors.white }}
      >
        Reports
      </Link>

    </div>
  </div>
</nav>

      <div className="p-8">
        <Outlet />
      </div>

    </div>
  );
}

export default MainLayout;