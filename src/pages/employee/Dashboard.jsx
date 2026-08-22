import React, { useContext, useState } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { User, Calendar, Clock, LogOut, Bell, Edit3, CheckCircle, XCircle, FileText, Download } from 'lucide-react';

const EmployeeDashboard = () => {
  const { user, logout } = useContext(AuthContext);
  const [activeTab, setActiveTab] = useState('profile');
  const [isEditing, setIsEditing] = useState(false);
  const [isCheckedIn, setIsCheckedIn] = useState(false);
  
  // Profile state for editing
  const [profileData, setProfileData] = useState({
    phone: user?.phone || '',
    address: user?.address || ''
  });

  // Leave state
  const [leaveForm, setLeaveForm] = useState({ type: 'Paid', from: '', to: '', remarks: '' });
  const [leaveRequests, setLeaveRequests] = useState([
    { id: 1, type: 'Sick Leave', from: '2026-08-25', to: '2026-08-26', status: 'Pending', remarks: 'Personal' }
  ]);

  const handleProfileSave = () => {
    user.phone = profileData.phone;
    user.address = profileData.address;
    setIsEditing(false);
  };

  const handleCheckInOut = () => {
    setIsCheckedIn(!isCheckedIn);
  };

  const handleLeaveSubmit = (e) => {
    e.preventDefault();
    setLeaveRequests([
      { id: Date.now(), ...leaveForm, status: 'Pending' },
      ...leaveRequests
    ]);
    setLeaveForm({ type: 'Paid', from: '', to: '', remarks: '' });
  };

  return (
    <div className="dashboard-layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="brand">Dayflow</div>
        
        <div className="nav-links">
          <div className={`nav-item ${activeTab === 'profile' ? 'active' : ''}`} onClick={() => setActiveTab('profile')}>
            <User size={20} /> Profile
          </div>
          <div className={`nav-item ${activeTab === 'attendance' ? 'active' : ''}`} onClick={() => setActiveTab('attendance')}>
            <Clock size={20} /> Attendance
          </div>
          <div className={`nav-item ${activeTab === 'leave' ? 'active' : ''}`} onClick={() => setActiveTab('leave')}>
            <Calendar size={20} /> Leave Requests
          </div>
          <div className={`nav-item ${activeTab === 'payroll' ? 'active' : ''}`} onClick={() => setActiveTab('payroll')}>
            <FileText size={20} /> Salary Slip
          </div>
        </div>

        <div className="nav-item text-muted" onClick={logout} style={{ marginTop: 'auto' }}>
          <LogOut size={20} /> Logout
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <div className="dashboard-header">
          <div>
            <h1>Hi, {user?.name} 👋</h1>
            <p className="text-muted">Welcome to your workspace.</p>
          </div>
          
          {/* Dayflow Alert Center */}
          <div style={{ position: 'relative' }}>
            <div className="card" style={{ padding: '0.75rem 1rem', display: 'flex', gap: '0.75rem', alignItems: 'center', background: 'rgba(59,130,246,0.05)', borderColor: 'rgba(59,130,246,0.2)' }}>
              <Bell size={18} className="text-muted" />
              <div>
                <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--accent-primary)' }}>DAYFLOW ALERTS</div>
                <div className="text-sm">Don't forget to check out today!</div>
              </div>
            </div>
          </div>
        </div>

        {activeTab === 'profile' && (
          <div className="grid-2">
            <div className="card">
              <div className="flex justify-between items-center mb-4">
                <h3>Personal Details</h3>
                {!isEditing ? (
                  <button className="btn btn-secondary" style={{ padding: '0.5rem' }} onClick={() => setIsEditing(true)}>
                    <Edit3 size={16} /> Edit
                  </button>
                ) : (
                  <button className="btn btn-primary" style={{ padding: '0.5rem' }} onClick={handleProfileSave}>
                    Save
                  </button>
                )}
              </div>
              
              <div className="grid-2 mb-3">
                <div>
                  <label className="text-muted text-sm">Full Name</label>
                  <div>{user?.name}</div>
                </div>
                <div>
                  <label className="text-muted text-sm">Employee ID</label>
                  <div>{user?.id}</div>
                </div>
              </div>
              
              <div className="grid-2 mb-3">
                <div>
                  <label className="text-muted text-sm">Email</label>
                  <div>{user?.email}</div>
                </div>
                <div>
                  <label className="text-muted text-sm">Department</label>
                  <div>{user?.department || 'N/A'}</div>
                </div>
              </div>

              <div className="grid-2 mb-3">
                <div>
                  <label className="text-muted text-sm">Phone Number</label>
                  {isEditing ? (
                    <input type="text" className="input-field" style={{ padding: '0.25rem 0.5rem' }} value={profileData.phone} onChange={(e) => setProfileData({...profileData, phone: e.target.value})} />
                  ) : (
                    <div>{user?.phone || 'Not provided'}</div>
                  )}
                </div>
                <div>
                  <label className="text-muted text-sm">Address</label>
                  {isEditing ? (
                    <input type="text" className="input-field" style={{ padding: '0.25rem 0.5rem', width: '100%' }} value={profileData.address} onChange={(e) => setProfileData({...profileData, address: e.target.value})} />
                  ) : (
                    <div>{user?.address || 'Not provided'}</div>
                  )}
                </div>
              </div>
            </div>
            
            <div className="card">
              <h3 className="mb-4">Recent Activity</h3>
              <div className="flex items-center gap-3 mb-3">
                <CheckCircle size={16} className="text-success" />
                <div className="text-sm">Attendance marked for today</div>
              </div>
              <div className="flex items-center gap-3 mb-3">
                <Clock size={16} className="text-warning" />
                <div className="text-sm">Leave request pending HR approval</div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'attendance' && (
          <div className="card" style={{ maxWidth: '600px' }}>
            <div className="flex justify-between items-center mb-4">
              <h3>Today's Attendance</h3>
              <span className={`status-badge status-${isCheckedIn ? 'present' : 'absent'}`}>
                {isCheckedIn ? 'Present' : 'Not Checked In'}
              </span>
            </div>
            
            <div className="flex gap-4 mb-4" style={{ background: 'var(--bg-primary)', padding: '1.5rem', borderRadius: '8px' }}>
              <div style={{ flex: 1 }}>
                <div className="text-muted text-sm mb-1">Check In Time</div>
                <div style={{ fontSize: '1.5rem', fontWeight: 600 }}>{isCheckedIn ? '09:05 AM' : '--:--'}</div>
              </div>
              <div style={{ flex: 1 }}>
                <div className="text-muted text-sm mb-1">Check Out Time</div>
                <div style={{ fontSize: '1.5rem', fontWeight: 600 }}>--:--</div>
              </div>
            </div>

            <div className="flex gap-3">
              <button className={`btn ${isCheckedIn ? 'btn-secondary' : 'btn-primary'}`} style={{ flex: 1 }} onClick={handleCheckInOut} disabled={isCheckedIn}>
                {isCheckedIn ? 'Checked In' : 'Check In'}
              </button>
              <button className="btn btn-secondary" style={{ flex: 1 }} onClick={handleCheckInOut} disabled={!isCheckedIn}>
                Check Out
              </button>
            </div>
          </div>
        )}

        {activeTab === 'leave' && (
          <div className="grid-2">
            <div className="card">
              <h3 className="mb-4">Apply for Leave</h3>
              <form onSubmit={handleLeaveSubmit}>
                <div className="input-group">
                  <label>Leave Type</label>
                  <select className="input-field" value={leaveForm.type} onChange={e => setLeaveForm({...leaveForm, type: e.target.value})} required>
                    <option value="Paid">Paid Leave</option>
                    <option value="Sick">Sick Leave</option>
                    <option value="Unpaid">Unpaid Leave</option>
                  </select>
                </div>
                
                <div className="grid-2 gap-3 mb-3">
                  <div className="input-group" style={{ marginBottom: 0 }}>
                    <label>From Date</label>
                    <input type="date" className="input-field" value={leaveForm.from} onChange={e => setLeaveForm({...leaveForm, from: e.target.value})} required />
                  </div>
                  <div className="input-group" style={{ marginBottom: 0 }}>
                    <label>To Date</label>
                    <input type="date" className="input-field" value={leaveForm.to} onChange={e => setLeaveForm({...leaveForm, to: e.target.value})} required />
                  </div>
                </div>

                <div className="input-group">
                  <label>Remarks</label>
                  <textarea className="input-field" rows="3" value={leaveForm.remarks} onChange={e => setLeaveForm({...leaveForm, remarks: e.target.value})} placeholder="Reason for leave..."></textarea>
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Submit Request</button>
              </form>
            </div>

            <div className="card">
              <h3 className="mb-4">Leave History</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {leaveRequests.map(req => (
                  <div key={req.id} style={{ padding: '1rem', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '8px' }}>
                    <div className="flex justify-between items-center mb-2">
                      <div style={{ fontWeight: 600 }}>{req.type}</div>
                      <span className={`status-badge ${req.status === 'Pending' ? 'status-leave' : req.status === 'Approved' ? 'status-present' : 'status-absent'}`}>
                        {req.status}
                      </span>
                    </div>
                    <div className="text-sm text-muted mb-1">{req.from} to {req.to}</div>
                    <div className="text-sm">{req.remarks}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'payroll' && (
          <div className="card" style={{ maxWidth: '600px', margin: '0 auto' }}>
            <div className="flex justify-between items-center mb-4 pb-4" style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
              <div>
                <h3>Salary Slip</h3>
                <div className="text-muted text-sm">August 2026</div>
              </div>
              <button className="btn btn-secondary">
                <Download size={16} /> Download
              </button>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div className="flex justify-between">
                <span className="text-muted">Basic Salary</span>
                <span>₹{user?.basicSalary || 30000}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted">Allowances</span>
                <span>₹{user?.allowances || 5000}</span>
              </div>
              <div className="flex justify-between" style={{ color: 'var(--danger)' }}>
                <span className="text-muted" style={{ color: 'var(--danger)' }}>Deductions</span>
                <span>- ₹{user?.deductions || 2000}</span>
              </div>
              
              <div className="flex justify-between mt-2 pt-3" style={{ borderTop: '1px solid rgba(255,255,255,0.1)', fontSize: '1.2rem', fontWeight: 'bold', color: 'var(--accent-primary)' }}>
                <span>Net Salary</span>
                <span>₹{(user?.basicSalary || 30000) + (user?.allowances || 5000) - (user?.deductions || 2000)}</span>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default EmployeeDashboard;
