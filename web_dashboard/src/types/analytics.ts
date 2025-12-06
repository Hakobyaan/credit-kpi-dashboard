export interface LoansByTypeItem {
  count: any;
  loanTypeId: number;
  loanTypeName: string;
  totalCount: number;
  totalAmount: number;
}

export interface LoansByBranchItem {
  count: any;
  branchId: number;
  branchName: string;
  totalCount: number;
  totalAmount: number;
}

export interface StageDurationItem {
  stageId: number;
  stageName: string;
  avgDurationDays: number;
  loanTypeName?: string;
  branchName?: string;
}

export interface KpiBreachItem {
  loanId: number;
  applicationId: string;
  borrowerName: string;
  branchName: string;
  loanTypeName: string;
  stageName: string;
  status: string;
  actualDurationDays: number | null;
  allowedKpiDays: number | null;
  breachByDays: number | null;
  applicationDate: string;
}
