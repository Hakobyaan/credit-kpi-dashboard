import React, { useEffect, useState } from "react";
import {
  fetchLoansByType,
  fetchLoansByBranch,
  fetchStageDuration,
  fetchKpiBreaches,
  FilterParams,
} from "../api/analytics";

import { FilterBar, FilterState } from "../components/filters/FilterBar";
import DonutChart from "../components/charts/DonutChart";
import BarChart from "../components/charts/BarChart";
import AreaChart from "../components/charts/AreaChart";
import { KpiBreachesTable } from "../components/table/KpiBreachesTable";

interface Branch {
  id: number;
  name: string;
}

const API_BASE =
  process.env.REACT_APP_API_URL || "http://localhost:5421";

const defaultFilter: FilterState = {
  customerName: "",
  fromDate: "",
  toDate: "",
  branchId: "",
  status: "",
};

const DashboardPage: React.FC = () => {
  const [filters, setFilters] = useState(defaultFilter);
  const [branches, setBranches] = useState<Branch[]>([]);
  const [byType, setByType] = useState<any[]>([]);
  const [byBranch, setByBranch] = useState<any[]>([]);
  const [stageDuration, setStageDuration] = useState<any[]>([]);
  const [kpi, setKpi] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  // ------------------------------
  // Load branches
  // ------------------------------
  useEffect(() => {
    const url = `${API_BASE}/branch`;
    console.log("FETCH BRANCHES:", url);

    fetch(url, {
      method: "GET",
      cache: "no-store",
      mode: "cors",
    })
      .then((r) => r.json())
      .then((d) => {
        const list = d?.data || d;
        setBranches(list);
      })
      .catch((err) => console.error("Branch fetch error:", err));
  }, []);

  // ------------------------------
  // Load analytics when filters change
  // ------------------------------
  useEffect(() => {
    const params: FilterParams = {
      customerName: filters.customerName || undefined,
      fromDate: filters.fromDate || undefined,
      toDate: filters.toDate || undefined,
      branchId: filters.branchId ? Number(filters.branchId) : undefined,
      status: filters.status || undefined,
    };

    setLoading(true);

    Promise.all([
      fetchLoansByType(params),
      fetchLoansByBranch(params),
      fetchStageDuration(params),
      fetchKpiBreaches(params),
    ])
      .then(([a, b, c, d]) => {
        setByType(a);
        setByBranch(b);
        setStageDuration(c);
        setKpi(d);
      })
      .catch((err) => console.error("Analytics fetch error:", err))
      .finally(() => setLoading(false));
  }, [filters]);

  return (
    <div className="page">
      <FilterBar value={filters} branches={branches} onChange={setFilters} />

      {loading && <div className="loading">Loading...</div>}

      <div className="chart-row">
        <div className="chart-card">
          <h3>Loans by type</h3>
          <DonutChart data={byType} />
        </div>

        <div className="chart-card">
          <h3>Loans by branch</h3>
          <BarChart data={byBranch} />
        </div>

        <div className="chart-card">
          <h3>Average stage duration (days)</h3>
          <AreaChart data={stageDuration} />
        </div>
      </div>

      <div className="table-card">
        <h3>Loans not meeting KPI</h3>
        <KpiBreachesTable data={kpi} />
      </div>
    </div>
  );
};

export default DashboardPage;
