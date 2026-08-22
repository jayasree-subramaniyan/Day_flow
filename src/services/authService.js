import { getUsers, saveUsers } from './db';

export const login = async (email, password) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const users = getUsers();
      const user = users.find(u => u.email === email && u.password === password);
      
      if (user) {
        // Exclude password from session
        const { password, ...userData } = user;
        localStorage.setItem('dayflow_session', JSON.stringify(userData));
        resolve(userData);
      } else {
        reject(new Error('Invalid email or password'));
      }
    }, 500); // Simulate network delay
  });
};

export const signup = async (userData) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const users = getUsers();
      if (users.find(u => u.email === userData.email || u.id === userData.id)) {
        reject(new Error('User with this email or Employee ID already exists'));
        return;
      }
      
      users.push(userData);
      saveUsers(users);
      resolve(true);
    }, 500);
  });
};

export const getCurrentUser = () => {
  const session = localStorage.getItem('dayflow_session');
  return session ? JSON.parse(session) : null;
};

export const logout = () => {
  localStorage.removeItem('dayflow_session');
};
