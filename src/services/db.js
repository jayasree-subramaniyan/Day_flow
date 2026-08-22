// Mock DB using LocalStorage
const INITIAL_USERS = [
  {
    id: 'E01',
    name: 'Arun',
    email: 'arun@dayflow.com',
    password: 'password123',
    role: 'Employee',
    department: 'EEE',
    phone: '9876543210',
    address: 'Chennai, TN',
    basicSalary: 30000,
    allowances: 5000,
    deductions: 2000
  },
  {
    id: 'H01',
    name: 'Priya',
    email: 'priya@dayflow.com',
    password: 'admin123',
    role: 'HR',
    department: 'HR',
    phone: '9876543211',
    address: 'Chennai, TN'
  }
];

export const initDB = () => {
  if (!localStorage.getItem('dayflow_users')) {
    localStorage.setItem('dayflow_users', JSON.stringify(INITIAL_USERS));
  }
};

export const getUsers = () => {
  return JSON.parse(localStorage.getItem('dayflow_users')) || [];
};

export const saveUsers = (users) => {
  localStorage.setItem('dayflow_users', JSON.stringify(users));
};
