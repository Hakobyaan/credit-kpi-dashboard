import React from "react";
import Chart from "react-apexcharts";

interface AreaProps {
  data?: { stageName?: string; avgDurationDays?: number }[];
}

export default function AreaChart({ data = [] }: AreaProps) {
  const labels = data.map((i) => i?.stageName || "Unknown");
  const values = data.map((i) => Number(i?.avgDurationDays || 0));

  return (
    <Chart
      type="area"
      height={260}
      series={[{ name: "Avg Days", data: values }]}
      options={{
        xaxis: {
          categories: labels,
          labels: { style: { colors: "#fff" } },
        },
        stroke: { curve: "smooth" },
        fill: { opacity: 0.3 },
        markers: { size: 4 },
      }}
    />
  );
}
