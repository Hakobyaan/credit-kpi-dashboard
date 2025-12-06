import React from "react";
import Chart from "react-apexcharts";

interface BarProps {
  data?: { branchName?: string; count?: number }[];
}

export default function BarChart({ data = [] }: BarProps) {
  const labels = data.map((i) => i?.branchName || "Unknown");
  const values = data.map((i) => Number(i?.count || 0));

  return (
    <Chart
      type="bar"
      height={260}
      series={[{ name: "Count", data: values }]}
   options={{
  chart: {
    foreColor: "#E2E8F0",
    toolbar: { show: false },
  },
  colors: ["#0EA5E9"],
  xaxis: {
    categories: labels,
    labels: { style: { colors: "#94A3B8" } },
  },
  yaxis: {
    labels: { style: { colors: "#94A3B8" } },
  },
  grid: {
    borderColor: "#1E293B",
  },
  plotOptions: {
    bar: {
      borderRadius: 6,
      columnWidth: "40%",
    },
  },
}}

    />
  );
}
