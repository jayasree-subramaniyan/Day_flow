import React, { useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { LogOut } from 'lucide-react';

const HRDashboard = () => {
  const { user, logout } = useContext(AuthContext);

  return (
    <div className="dashboard-layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="brand">Dayflow <span style={{fontSize: '0.8rem', color: 'var(--accent-primary)', marginLeft: '4px'}}>HR</span></div>
        
        <div className="nav-links">
          <div className="nav-item active">Dashboard</div>
          <div className="nav-item">Employees</div>
          <div className="nav-item">Leave Approvals</div>
          <div className="nav-item">Payroll</div>
        </div>

        <div className="nav-item text-muted" onClick={logout} style={{ marginTop: 'auto' }}>
          <LogOut size={20} />
          Logout
        </div>
      </aside>

      <main className="main-content">
        <h1>HR Control Center</h1>
        <p className="text-muted">Welcome, {user?.name}</p>
        
        <div className="card mt-4">
          <p>Phase 3 features will be implemented here.</p>
        </div>
      </main>
    </div>
  );
};

export default HRDashboard;
