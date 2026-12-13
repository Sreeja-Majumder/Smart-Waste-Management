import colors from "../theme/colors";

function ScheduleCard({ area, date, vehicle, status }) {
  return (
    <div
     className="rounded-xl shadow-md p-5 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 cursor-pointer"
      style={{
        backgroundColor: colors.white,
        border: `1px solid ${colors.border}`,
      }}
    >
      <h2
        className="text-xl font-bold"
        style={{ color: colors.primary }}
      >
        📍 {area}
      </h2>

      <p className="mt-4" style={{ color: colors.text }}>
        📅 <strong>Date:</strong> {date}
      </p>

      <p className="mt-2" style={{ color: colors.text }}>
        🚛 <strong>Vehicle:</strong> {vehicle}
      </p>

      <div className="mt-4">
        <span
          className="px-3 py-1 rounded-full text-sm font-semibold"
          style={{
            backgroundColor:
              status === "Completed"
                ? colors.cardGreen
                : status === "Pending"
                ? "#FFF4CC"
                : "#D9ECFF",

            color:
              status === "Completed"
                ? colors.primary
                : status === "Pending"
                ? "#B26A00"
                : "#005BBB",
          }}
        >
          {status}
        </span>
      </div>
    </div>
  );
}

export default ScheduleCard;