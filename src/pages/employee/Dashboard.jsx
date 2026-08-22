import React, { useContext, useState } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { User, Calendar, Clock, LogOut, Bell, Edit3, CheckCircle, XCircle } from 'lucide-react';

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

  const handleProfileSave = () => {
    // Mock save logic
    user.phone = profileData.phone;
    user.address = profileData.address;
    setIsEditing(false);
  };

  const handleCheckInOut = () => {
    setIsCheckedIn(!isCheckedIn);
  };

  return (
    <div className="dashboard-layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="brand">Dayflow</div>
        
        <div className="nav-links">
          <div className={`nav-item ${activeTab === 'profile' ? 'active' : ''}`} onClick={() => setActiveTab('profile')}>
            <User size={20} />
            Profile
          </div>
          <div className={`nav-item ${activeTab === 'attendance' ? 'active' : ''}`} onClick={() => setActiveTab('attendance')}>
            <Clock size={20} />
            Attendance
          </div>
          <div className={`nav-item ${activeTab === 'leave' ? 'active' : ''}`} onClick={() => setActiveTab('leave')}>
            <Calendar size={20} />
            Leave Requests
          </div>
        </div>

        <div className="nav-item text-muted" onClick={logout} style={{ marginTop: 'auto' }}>
          <LogOut size={20} />
          Logout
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
            <div className="card" style={{ padding: '0.75rem 1rem', display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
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
                    <input 
                      type="text" 
                      className="input-field" 
                      style={{ padding: '0.25rem 0.5rem' }} 
                      value={profileData.phone}
                      onChange={(e) => setProfileData({...profileData, phone: e.target.value})}
                    />
                  ) : (
                    <div>{user?.phone || 'Not provided'}</div>
                  )}
                </div>
                <div>
                  <label className="text-muted text-sm">Address</label>
                  {isEditing ? (
                    <input 
                      type="text" 
                      className="input-field" 
                      style={{ padding: '0.25rem 0.5rem', width: '100%' }} 
                      value={profileData.address}
                      onChange={(e) => setProfileData({...profileData, address: e.target.value})}
                    />
                  ) : (
                    <div>{user?.address || 'Not provided'}</div>
                  )}
                </div>
              </div>
            </div>
            
            <div className="card">
              <h3 className="mb-4">Recent Activity</h3>
              <div className="flex items-center gap-3 mb-3">
                <CheckCircle size={16} className="text-muted" />
                <div className="text-sm">Attendance marked for today</div>
              </div>
              <div className="flex items-center gap-3 mb-3">
                <Calendar size={16} className="text-muted" />
                <div className="text-sm">Leave request pending</div>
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
              <button 
                className={`btn ${isCheckedIn ? 'btn-secondary' : 'btn-primary'}`} 
                style={{ flex: 1 }}
                onClick={handleCheckInOut}
                disabled={isCheckedIn}
              >
                {isCheckedIn ? 'Checked In' : 'Check In'}
              </button>
              <button 
                className="btn btn-secondary" 
                style={{ flex: 1 }}
                onClick={handleCheckInOut}
                disabled={!isCheckedIn}
              >
                Check Out
              </button>
            </div>
          </div>
        )}

        {activeTab === 'leave' && (
          <div className="card">
            <h3>Leave Management</h3>
            <p className="text-muted">Coming in Phase 3...</p>
          </div>
        )}
      </main>
    </div>
  );
};

export default EmployeeDashboard;
