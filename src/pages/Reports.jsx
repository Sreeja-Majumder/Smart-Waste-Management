import { useEffect, useState } from "react";
import colors from "../theme/colors";
import API from "../api/api";
function Reports() {

  const [reportData, setReportData] = useState({});

  useEffect(() => {

    const fetchReports = async () => {
      try {

        const response = await API.get("/reports");

        setReportData(response.data.data);

      } catch (error) {
        console.error("Reports error:", error);
      }
    };

    fetchReports();

  }, []);
  return (
    <div>
      <h1
  className="text-4xl font-bold"
  style={{ color: colors.primary }}
>
        Reports Page
      </h1>

      <p className="text-gray-600 mt-2">
        View generated waste management reports.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">

        <div className="bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-xl font-semibold">
            Monthly Report
          </h2>

          <p className="text-gray-500 mt-2">
  Total Schedules: {reportData.totalSchedules || 0}
</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-xl font-semibold">
            Area Report
          </h2>

          <p className="text-gray-500 mt-2">
  Completed Schedules: {reportData.completedSchedules || 0}
</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-xl font-semibold">
            Vehicle Report
          </h2>

         <p className="text-gray-500 mt-2">
  Total Waste Collected: {reportData.totalWaste || 0}
</p>
        </div>

      </div>
    </div>
  );
}

export default Reports;