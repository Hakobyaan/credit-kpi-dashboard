import React from "react";
import Chart from "react-apexcharts";

interface DonutProps {
  data?: { loanTypeName?: string; count?: number }[];
}

export default function DonutChart({ data = [] }: DonutProps) {
  if (!Array.isArray(data) || data.length === 0) {
    return <div style={{ color: "#aaa" }}>No data</div>;
  }

  const labels = data.map((i) => i?.loanTypeName || "Unknown");
  const values = data.map((i) => Number(i?.count || 0));

  return (
    <Chart
      type="donut"
      height={260}
      series={values}
      options={{
        labels,
        legend: { position: "bottom", labels: { colors: "#fff" } },
        dataLabels: { enabled: true },
      }}
    />
  );
}
