import { useEffect, useState } from "react";
import ScheduleCard from "../components/ScheduleCard";
import Calendar from "../components/Calendar";
import colors from "../theme/colors";
import API from "../api/api";

function ScheduleManagement() {
  
  const [schedules, setSchedules] = useState([]);
  
  useEffect(() => {
  const fetchSchedules = async () => {
    try {
      const response = await API.get("/schedules");
      console.log(response.data);
      console.log(response.data.data);

      setSchedules(response.data.data);

      console.log("Schedules:", response.data.data);
      
    } catch (error) {
      console.error("Error fetching schedules:", error);
    }
  };

  fetchSchedules();
}, []);
  return (
    <div
  className="min-h-screen p-8"
  style={{ backgroundColor: colors.background }}
>
      <h1
  className="text-4xl font-bold"
  style={{ color: colors.primary }}
>
        Schedule Management
      </h1>

      <p className="mt-2"
style={{ color: colors.muted }}>
        Manage waste collection schedules efficiently.
      </p>

      <div className="mt-8 flex flex-col md:flex-row justify-between gap-4">
        <input
  type="text"
  placeholder="Search Schedule..."
  className="border rounded-lg px-4 py-2 w-full md:w-80 focus:outline-none focus:ring-2"
  style={{
    borderColor: colors.border,
  }}
/>

        <button
  className="px-6 py-2 rounded-lg transition"
  style={{
    backgroundColor: colors.button,
    color: colors.white,
  }}
>
  + Add Schedule
</button>
      </div>

      <Calendar schedules={schedules} />

  <div className="mt-8">
  <h2 className="text-xl font-bold">
    Total schedules: {schedules.length}
  </h2>

  <div className="grid gap-4 mt-4 md:grid-cols-2 lg:grid-cols-3">
    {schedules.map((schedule) => (
      <ScheduleCard
        key={schedule._id}
        schedule={schedule}
      />
    ))}
  </div>
</div>
    </div>
  );
}

export default ScheduleManagement;