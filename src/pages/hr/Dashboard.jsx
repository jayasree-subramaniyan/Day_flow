import React, { useContext, useState, useEffect } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { getUsers } from '../../services/db';
import { Users, Calendar, CheckSquare, LogOut, ArrowRight, X, Clock } from 'lucide-react';

const HRDashboard = () => {
  const { user, logout } = useContext(AuthContext);
  const [employees, setEmployees] = useState([]);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedEmployee, setSelectedEmployee] = useState(null); // For One-Click Switch

  useEffect(() => {
    // Only load employees (exclude HR roles for standard metrics)
    const allUsers = getUsers();
    setEmployees(allUsers.filter(u => u.role === 'Employee'));
  }, []);

  const totalEmployees = employees.length;
  const presentCount = employees.filter(e => e.status === 'Present').length;
  const absentCount = employees.filter(e => e.status === 'Absent').length;
  const leaveCount = employees.filter(e => e.status === 'Leave').length;

  const renderDashboard = () => (
    <>
      <div className="dashboard-header mb-4">
        <div>
          <h1>HR Control Center</h1>
          <p className="text-muted">Welcome, {user?.name}</p>
        </div>
      </div>

      {/* Top Metrics Cards */}
      <div className="grid-cards">
        <div className="card">
          <div className="flex items-center gap-3 mb-2">
            <div style={{ padding: '0.5rem', background: 'rgba(59, 130, 246, 0.1)', borderRadius: '8px', color: 'var(--accent-primary)'}}>
              <Users size={20} />
            </div>
            <div className="text-muted text-sm font-semibold">Total Employees</div>
          </div>
          <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>{totalEmployees}</div>
        </div>
        
        <div className="card">
          <div className="flex items-center gap-3 mb-2">
            <div style={{ padding: '0.5rem', background: 'rgba(16, 185, 129, 0.1)', borderRadius: '8px', color: 'var(--success)'}}>
              <CheckSquare size={20} />
            </div>
            <div className="text-muted text-sm font-semibold">Present Today</div>
          </div>
          <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>{presentCount}</div>
        </div>

        <div className="card">
          <div className="flex items-center gap-3 mb-2">
            <div style={{ padding: '0.5rem', background: 'rgba(245, 158, 11, 0.1)', borderRadius: '8px', color: 'var(--warning)'}}>
              <Calendar size={20} />
            </div>
            <div className="text-muted text-sm font-semibold">On Leave</div>
          </div>
          <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>{leaveCount}</div>
        </div>
      </div>

      <div className="grid-2">
        {/* Employee List with One-Click Switch */}
        <div className="card">
          <div className="flex justify-between items-center mb-4">
            <h3>Employee Roster</h3>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {employees.map(emp => (
              <div key={emp.id} style={{ 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'space-between',
                padding: '1rem',
                background: 'rgba(255, 255, 255, 0.02)',
                borderRadius: '8px',
                border: '1px solid rgba(255,255,255,0.05)'
              }}>
                <div>
                  <div style={{ fontWeight: 600 }}>{emp.name}</div>
                  <div className="text-sm text-muted">{emp.id} • {emp.department}</div>
                </div>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <span className={`status-badge status-${emp.status.toLowerCase()}`}>
                    {emp.status}
                  </span>
                  
                  <button 
                    className="btn btn-secondary" 
                    style={{ padding: '0.4rem 0.75rem', fontSize: '0.85rem' }}
                    onClick={() => setSelectedEmployee(emp)}
                  >
                    View <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Workforce Analytics */}
        <div>
          <div className="card mb-4">
            <h3 className="mb-4">Workforce Analytics</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <div className="flex justify-between mb-1 text-sm">
                  <span>Present ({presentCount})</span>
                  <span>{Math.round((presentCount/totalEmployees) * 100)}%</span>
                </div>
                <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px' }}>
                  <div style={{ width: `${(presentCount/totalEmployees) * 100}%`, height: '100%', background: 'var(--success)', borderRadius: '4px' }}></div>
                </div>
              </div>
              
              <div>
                <div className="flex justify-between mb-1 text-sm">
                  <span>On Leave ({leaveCount})</span>
                  <span>{Math.round((leaveCount/totalEmployees) * 100)}%</span>
                </div>
                <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px' }}>
                  <div style={{ width: `${(leaveCount/totalEmployees) * 100}%`, height: '100%', background: 'var(--warning)', borderRadius: '4px' }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-1 text-sm">
                  <span>Absent ({absentCount})</span>
                  <span>{Math.round((absentCount/totalEmployees) * 100)}%</span>
                </div>
                <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px' }}>
                  <div style={{ width: `${(absentCount/totalEmployees) * 100}%`, height: '100%', background: 'var(--danger)', borderRadius: '4px' }}></div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="card" style={{ background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.1), rgba(167, 139, 250, 0.1))', borderColor: 'rgba(96, 165, 250, 0.2)' }}>
            <h3 className="mb-2" style={{ color: 'var(--accent-primary)' }}>DAYFLOW ALERTS</h3>
            <ul style={{ paddingLeft: '1.25rem', color: 'var(--text-secondary)', fontSize: '0.9rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <li>3 leave requests pending approval</li>
              <li>2 attendance records incomplete</li>
              <li>Payroll processing due in 3 days</li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );

  return (
    <div className="dashboard-layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="brand">Dayflow <span style={{fontSize: '0.75rem', padding: '2px 6px', borderRadius: '4px', background: 'rgba(59,130,246,0.2)', color: 'var(--accent-primary)', marginLeft: '8px'}}>HR</span></div>
        
        <div className="nav-links">
          <div className={`nav-item ${activeTab === 'dashboard' ? 'active' : ''}`} onClick={() => setActiveTab('dashboard')}>
            <Users size={20} /> Dashboard
          </div>
          <div className={`nav-item ${activeTab === 'leaves' ? 'active' : ''}`} onClick={() => setActiveTab('leaves')}>
            <Calendar size={20} /> Leave Approvals
          </div>
          <div className={`nav-item ${activeTab === 'payroll' ? 'active' : ''}`} onClick={() => setActiveTab('payroll')}>
            <CheckSquare size={20} /> Payroll
          </div>
        </div>

        <div className="nav-item text-muted" onClick={logout} style={{ marginTop: 'auto' }}>
          <LogOut size={20} /> Logout
        </div>
      </aside>

      <main className="main-content" style={{ position: 'relative' }}>
        
        {/* Main View Content */}
        {activeTab === 'dashboard' && renderDashboard()}
        {activeTab === 'leaves' && <div><h2>Leave Approvals</h2><p className="text-muted mt-2">Coming in Phase 4...</p></div>}
        {activeTab === 'payroll' && <div><h2>Payroll Management</h2><p className="text-muted mt-2">Coming in Phase 5...</p></div>}

        {/* ONE-CLICK EMPLOYEE SWITCH OVERLAY */}
        {selectedEmployee && (
          <div style={{
            position: 'absolute',
            top: 0, left: 0, right: 0, bottom: 0,
            background: 'var(--bg-primary)',
            zIndex: 10,
            padding: '2rem',
            animation: 'slideIn 0.3s ease'
          }}>
            <style>{`
              @keyframes slideIn {
                from { transform: translateX(20px); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
              }
            `}</style>
            
            <div className="flex justify-between items-center mb-4">
              <div>
                <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  {selectedEmployee.name} 
                  <span className={`status-badge status-${selectedEmployee.status.toLowerCase()}`}>{selectedEmployee.status}</span>
                </h2>
                <div className="text-muted">{selectedEmployee.id} • {selectedEmployee.department}</div>
              </div>
              <button className="btn btn-secondary" onClick={() => setSelectedEmployee(null)}>
                <X size={18} /> Close View
              </button>
            </div>

            <div className="grid-2 mt-4">
              <div className="card">
                <h3 className="mb-4">Profile Details</h3>
                <div className="grid-2 gap-3">
                  <div>
                    <label className="text-muted text-sm">Email</label>
                    <div>{selectedEmployee.email}</div>
                  </div>
                  <div>
                    <label className="text-muted text-sm">Phone</label>
                    <div>{selectedEmployee.phone}</div>
                  </div>
                  <div style={{ gridColumn: 'span 2' }}>
                    <label className="text-muted text-sm">Address</label>
                    <div>{selectedEmployee.address}</div>
                  </div>
                </div>
              </div>
              
              <div className="card">
                <h3 className="mb-4">Quick Stats</h3>
                <div className="flex items-center gap-3 mb-3">
                  <Clock size={18} className="text-muted" />
                  <div>
                    <div className="text-sm text-muted">Avg. Check-in</div>
                    <div style={{ fontWeight: 500 }}>09:15 AM</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 mb-3">
                  <Calendar size={18} className="text-muted" />
                  <div>
                    <div className="text-sm text-muted">Leaves Taken (YTD)</div>
                    <div style={{ fontWeight: 500 }}>4 Days</div>
                  </div>
                </div>
              </div>
            </div>
            
          </div>
        )}
      </main>
    </div>
  );
};

export default HRDashboard;
