import React, { ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

const AppLayout: React.FC<Props> = ({ children }) => {
  return (
    <div className="app-root">
      <header className="app-header">
        <div className="app-header-left">
          <span className="app-logo">CC</span>
          <div>
            <div className="app-title">Credit Conveyor Dashboard</div>
            <div className="app-subtitle">
              Loan pipeline · Stages · KPI monitoring
            </div>
          </div>
        </div>
        <div className="app-header-right">
          <span className="badge">Demo</span>
        </div>
      </header>
      <main className="app-main">{children}</main>
    </div>
  );
};

export default AppLayout;
