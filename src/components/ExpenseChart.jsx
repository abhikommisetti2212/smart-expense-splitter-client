import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

function ExpenseChart({ expenses }) {

  const chartData =
    expenses.map(
      (expense) => ({
        name: expense.title,
        value: Number(
          expense.amount
        ),
      })
    );

  let runningTotal = 0;

  const trendData =
    expenses.map(
      (expense) => {

        runningTotal +=
          Number(
            expense.amount
          );

        return {
          date: new Date(
            expense.createdAt
          ).toLocaleDateString(),

          total:
            runningTotal,
        };
      }
    );

  const COLORS = [
    "#4F46E5",
    "#10B981",
    "#F59E0B",
    "#EF4444",
    "#8B5CF6",
    "#06B6D4",
  ];

  return (

    <div className="space-y-8">

      {/* Pie Chart */}

      <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-xl">

        <h2 className="text-2xl font-bold mb-4 dark:text-white">
          Expense Analytics
        </h2>

        <ResponsiveContainer
          width="100%"
          height={350}
        >

          <PieChart>

            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              outerRadius={120}
              dataKey="value"
              label
            >

              {chartData.map(
                (
                  entry,
                  index
                ) => (

                  <Cell
                    key={index}
                    fill={
                      COLORS[
                        index %
                        COLORS.length
                      ]
                    }
                  />

                )
              )}

            </Pie>

            <Tooltip />

            <Legend />

          </PieChart>

        </ResponsiveContainer>

      </div>

      {/* Line Chart */}

      <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-xl">

        <h2 className="text-2xl font-bold mb-4 dark:text-white">
          Expense Trend
        </h2>

        <ResponsiveContainer
          width="100%"
          height={350}
        >

          <LineChart
            data={trendData}
          >

            <CartesianGrid
              strokeDasharray="3 3"
            />

            <XAxis
              dataKey="date"
            />

            <YAxis />

            <Tooltip />

            <Line
              type="monotone"
              dataKey="total"
              stroke="#4F46E5"
              strokeWidth={4}
            />

          </LineChart>

        </ResponsiveContainer>

      </div>

    </div>
  );
}

export default ExpenseChart;