import React from 'react';

export interface FilterState {
  customerName: string;
  fromDate: string;
  toDate: string;
  branchId: string;
  status: string;
}

interface Branch {
  id: number;
  name: string;
}

interface Props {
  value: FilterState;
  branches: Branch[];
  onChange: (value: FilterState) => void;
}

const statuses = [
  { value: '', label: 'All statuses' },
  { value: 'draft', label: 'Draft' },
  { value: 'in_process', label: 'In process' },
  { value: 'approved', label: 'Approved' },
  { value: 'rejected', label: 'Rejected' },
  { value: 'disbursed', label: 'Disbursed' },
  { value: 'closed', label: 'Closed' },
];

export const FilterBar: React.FC<Props> = ({ value, branches, onChange }) => {
  const update = (patch: Partial<FilterState>) =>
    onChange({ ...value, ...patch });

  return (
    <div className="filter-bar">
      <div className="filter-field">
        <label>Customer</label>
        <input
          value={value.customerName}
          onChange={(e) => update({ customerName: e.target.value })}
          placeholder="Name or ClientID..."
        />
      </div>

      <div className="filter-field">
        <label>From date</label>
        <input
          type="date"
          value={value.fromDate}
          onChange={(e) => update({ fromDate: e.target.value })}
        />
      </div>

      <div className="filter-field">
        <label>To date</label>
        <input
          type="date"
          value={value.toDate}
          onChange={(e) => update({ toDate: e.target.value })}
        />
      </div>

      <div className="filter-field">
        <label>Branch</label>
        <select
          value={value.branchId}
          onChange={(e) => update({ branchId: e.target.value })}
        >
          <option value="">All branches</option>
          {branches.map((b) => (
            <option key={b.id} value={b.id}>
              {b.name}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-field">
        <label>Status</label>
        <select
          value={value.status}
          onChange={(e) => update({ status: e.target.value })}
        >
          {statuses.map((s) => (
            <option key={s.value} value={s.value}>
              {s.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};
