function SummaryCard({ title, value }) {
  return (
    <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition">
      <h3 className="text-gray-600 text-lg">
        {title}
      </h3>

      <p className="text-4xl font-bold text-green-700 mt-3">
        {value}
      </p>
    </div>
  );
}

export default SummaryCard;