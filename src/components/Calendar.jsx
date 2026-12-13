function Calendar({ schedules }) {
  return (
    <div className="bg-white rounded-xl shadow-md p-6 mt-8">
      <h2 className="text-2xl font-semibold text-gray-800 mb-4">
        Collection Calendar
      </h2>

      {schedules.length === 0 ? (
        <p>No schedules available</p>
      ) : (
        <div className="space-y-3">
          {schedules.map((schedule) => (
            <div key={schedule._id}>
              📅 {new Date(schedule.date).toLocaleDateString()} - {schedule.area}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Calendar;