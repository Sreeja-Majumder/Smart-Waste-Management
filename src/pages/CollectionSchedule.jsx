import colors from "../theme/colors";
import collectionScheduleData from "../data/collectionScheduleData";
function CollectionSchedule() {
  return (
   <div className="min-h-screen bg-gray-100 p-8">
  <h1
  className="text-4xl font-bold"
  style={{ color: colors.primary }}
>
    Collection Schedule
  </h1>

  <p className="text-gray-600 mt-2">
    View all waste collection schedules.
  </p>

  <div className="mt-8 overflow-x-auto bg-white rounded-xl shadow-md">
    <table className="w-full border-collapse">
      <thead className="bg-green-600 text-white">
        <tr>
          <th className="p-4 text-left">Area</th>
          <th className="p-4 text-left">Date</th>
          <th className="p-4 text-left">Vehicle</th>
          <th className="p-4 text-left">Status</th>
          <th className="p-4 text-left">Action</th>
        </tr>
      </thead>

      <tbody>
        {collectionScheduleData.map((schedule) => (
          <tr
            key={schedule.id}
            className="border-b hover:bg-gray-100"
          >
            <td className="p-4">{schedule.area}</td>
            <td className="p-4">{schedule.date}</td>
            <td className="p-4">{schedule.vehicle}</td>
            <td className="p-4">
  <span
    className="px-3 py-1 rounded-full text-sm font-semibold"
    style={{
      backgroundColor:
        schedule.status === "Completed"
          ? colors.cardGreen
          : schedule.status === "Pending"
          ? "#FFF4CC"
          : "#D9ECFF",

      color:
        schedule.status === "Completed"
          ? colors.primary
          : schedule.status === "Pending"
          ? "#B26A00"
          : "#005BBB",
    }}
  >
    {schedule.status}
  </span>
</td>
            <td className="p-4">
    <button
  className="px-4 py-2 rounded-lg transition duration-300"
  style={{
    backgroundColor: colors.button,
    color: colors.white,
  }}
>
  View
</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
</div>
  );
}

export default CollectionSchedule;