import React from 'react';
import { KpiBreachItem } from '../../types/analytics';

interface Props {
  data: KpiBreachItem[];
}

export const KpiBreachesTable: React.FC<Props> = ({ data }) => {
  return (
    <div className="card">
      <div className="card-title">Loans not meeting KPI</div>
      <div className="card-body table-wrapper">
        <table className="kpi-table">
          <thead>
            <tr>
              <th>Application ID</th>
              <th>Borrower</th>
              <th>Branch</th>
              <th>Loan type</th>
              <th>Stage</th>
              <th>Actual (days)</th>
              <th>Allowed</th>
              <th>Breach by</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row, idx) => (
              <tr key={`${row.loanId}-${row.stageName}-${idx}`}>
                <td>{row.applicationId}</td>
                <td>{row.borrowerName}</td>
                <td>{row.branchName}</td>
                <td>{row.loanTypeName}</td>
                <td>{row.stageName}</td>
                <td className="num">
                  {row.actualDurationDays ?? '-'}
                </td>
                <td className="num">
                  {row.allowedKpiDays ?? '-'}
                </td>
                <td className="num">
                  {row.breachByDays ?? '-'}
                </td>
                <td>{row.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
