import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { useContext } from "react";
import { AuthContext } from "../context/AuthProvider";

const PFADoughnut = () => {
  const { enrichedBudgets } = useContext(AuthContext);
  const chartData = enrichedBudgets.map((budget) => ({
    name: budget.category,
    value: budget.spentAmount,
    color: budget.theme,
  }));
  const totalSpent = chartData.reduce((sum, item) => sum + item.value, 0);

  return (
    <div className="chart-container">
      <ResponsiveContainer width="100%" height={240}>
        <PieChart>
          <Pie
            data={chartData}
            dataKey="value"
            nameKey="name"
            innerRadius={72}
            outerRadius={104}
            paddingAngle={2}
            stroke="none"
          >
            {chartData.map((entry) => (
              <Cell key={entry.name} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip
            formatter={(value) => [`$${Number(value).toFixed(2)}`, "Spent"]}
          />
        </PieChart>
      </ResponsiveContainer>
      <div className="chart-center-label">
        <strong>${totalSpent.toFixed(0)}</strong>
        <span>of budgets spent</span>
      </div>
    </div>
  );
};

export default PFADoughnut;
