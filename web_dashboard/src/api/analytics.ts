import { apiGet } from "./http";
import {
  LoansByTypeItem,
  LoansByBranchItem,
  StageDurationItem,
  KpiBreachItem,
} from "../types/analytics";

export interface FilterParams {
  fromDate?: string;
  toDate?: string;
  branchId?: number;
  status?: string;
  customerName?: string; // supports Armenian/English
}

function unwrap<T>(res: any): T {
  // res always = { data: [...] }
  return res.data as T;
}

// Loans by type
export async function fetchLoansByType(filters: FilterParams = {}) {
  const res = await apiGet("/analytic/metrics/by-type", filters);
  return unwrap<LoansByTypeItem[]>(res);
}

// Loans by branch
export async function fetchLoansByBranch(filters: FilterParams = {}) {
  const res = await apiGet("/analytic/metrics/by-branch", filters);
  return unwrap<LoansByBranchItem[]>(res);
}

// Stage duration
export async function fetchStageDuration(filters: FilterParams = {}) {
  const res = await apiGet("/analytic/metrics/stage-duration", filters);
  return unwrap<StageDurationItem[]>(res);
}

// KPI Breaches
export async function fetchKpiBreaches(filters: FilterParams = {}) {
  const res = await apiGet("/analytic/kpi/breaches", filters);
  return unwrap<KpiBreachItem[]>(res);
}
