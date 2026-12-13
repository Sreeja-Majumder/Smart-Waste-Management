import { useEffect, useState } from "react";
import StatisticsCard from "../components/StatisticsCard";
import AnalyticsChart from "../components/AnalyticsChart";
import ProgressBar from "../components/ProgressBar";
import SummaryCard from "../components/SummaryCard";
import colors from "../theme/colors";
import API from "../api/api";

function AnalyticsDashboard() {

  const [overview, setOverview] = useState({});
  const [chartData, setChartData] = useState([]);

  useEffect(() => {

  const fetchAnalytics = async () => {
    try {

      const overviewResponse = await API.get("/analytics/overview");

      const wasteResponse = await API.get("/analytics/waste-per-area");

      setOverview(overviewResponse.data.data);

      setChartData(wasteResponse.data.data);

    } catch (error) {
      console.error("Analytics error:", error);
    }
  };

  fetchAnalytics();

}, []);

  return (
    <div className="min-h-screen bg-gray-100 p-8">
 <h1
  className="text-4xl font-bold"
  style={{ color: colors.primary }}
>
    Analytics Dashboard
  </h1>

  <p className="text-gray-600 mt-2">
    Monitor waste collection performance.
  </p>

  {/* Statistics Cards */}
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">

  {[
    {
      id: 1,
      title: "Total Schedules",
      value: overview.totalSchedules || 0,
    },
    {
      id: 2,
      title: "Completed",
      value: overview.completedSchedules || 0,
    },
    {
      id: 3,
      title: "Pending",
      value: overview.pendingSchedules || 0,
    }
  ].map((item) => (
    <StatisticsCard
  key={item.id}
  title={item.title}
  value={item.value}
  icon={null}
/>
  ))}

</div>
  <AnalyticsChart data={chartData} />
 <ProgressBar
  completed={overview.completedSchedules}
  total={overview.totalSchedules}
/>
  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">

  <SummaryCard
    title="Today's Jobs"
    value="25"
  />

  <SummaryCard
    title="Active Trucks"
    value="8"
  />

  <SummaryCard
    title="Efficiency"
    value="92%"
  />

</div>
</div>
  );
}

export default AnalyticsDashboard;