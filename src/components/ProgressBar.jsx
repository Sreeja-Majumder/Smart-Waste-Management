function ProgressBar({ completed, total }) {

  const percentage = total
    ? Math.round((completed / total) * 100)
    : 0;

  return (
    <div className="bg-white rounded-xl shadow-md p-6 mt-8">

      <h2 className="text-2xl font-semibold text-gray-800 mb-4">
        Collection Progress
      </h2>

      <div className="flex justify-between mb-2">

        <span className="font-medium text-gray-700">
          Completed Collections
        </span>

        <span className="font-bold text-green-600">
          {percentage}%
        </span>

      </div>


      <div className="w-full bg-gray-200 rounded-full h-5">

        <div
          className="bg-green-600 h-5 rounded-full"
          style={{ width: `${percentage}%` }}
        ></div>

      </div>

    </div>
  );
}

export default ProgressBar;