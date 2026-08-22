import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import { UserPlus } from 'lucide-react';

const Signup = () => {
  const [formData, setFormData] = useState({
    id: '',
    name: '',
    email: '',
    password: '',
    role: 'Employee'
  });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { signup, login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      await signup(formData);
      // Auto login after signup
      const user = await login(formData.email, formData.password);
      if (user.role === 'HR') {
        navigate('/hr');
      } else {
        navigate('/employee');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h1>Join Dayflow</h1>
          <p>Create your account to get started.</p>
        </div>
        
        {error && <div className="error-msg">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="grid-2" style={{ gap: '1rem', marginBottom: 0 }}>
            <div className="input-group">
              <label>Employee ID</label>
              <input 
                type="text" 
                name="id"
                className="input-field"
                value={formData.id}
                onChange={handleChange}
                placeholder="e.g. E05"
                required 
              />
            </div>
            
            <div className="input-group">
              <label>Role</label>
              <select 
                name="role" 
                className="input-field" 
                value={formData.role} 
                onChange={handleChange}
              >
                <option value="Employee">Employee</option>
                <option value="HR">HR / Admin</option>
              </select>
            </div>
          </div>

          <div className="input-group">
            <label>Full Name</label>
            <input 
              type="text" 
              name="name"
              className="input-field"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g. Arun Kumar"
              required 
            />
          </div>

          <div className="input-group">
            <label>Email Address</label>
            <input 
              type="email" 
              name="email"
              className="input-field"
              value={formData.email}
              onChange={handleChange}
              placeholder="e.g. arun@dayflow.com"
              required 
            />
          </div>
          
          <div className="input-group">
            <label>Password</label>
            <input 
              type="password" 
              name="password"
              className="input-field"
              value={formData.password}
              onChange={handleChange}
              placeholder="••••••••"
              required 
              minLength={6}
            />
          </div>

          <button type="submit" className="btn btn-primary" style={{width: '100%'}} disabled={isLoading}>
            <UserPlus size={18} />
            {isLoading ? 'Creating Account...' : 'Sign Up'}
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>
          <p className="text-muted text-sm">
            Already have an account? <Link to="/login">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
