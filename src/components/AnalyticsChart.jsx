import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function AnalyticsChart({ data }) {

  return (
    <div className="bg-white rounded-xl shadow-md p-6 mt-10">
      <h2 className="text-2xl font-semibold text-gray-800 mb-6">
        Waste Per Area
      </h2>

      <div className="w-full h-80">
        <ResponsiveContainer width="100%" height="100%">

          <BarChart data={data}>

            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="area" />

            <YAxis />

            <Tooltip />

            <Bar
              dataKey="totalBins"
              fill="#16a34a"
              radius={[6, 6, 0, 0]}
            />

          </BarChart>

        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default AnalyticsChart;