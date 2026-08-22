const INITIAL_USERS = [
  {
    id: 'E01',
    name: 'Arun Kumar',
    email: 'arun@dayflow.com',
    password: 'password123',
    role: 'Employee',
    department: 'Engineering',
    phone: '9876543210',
    address: 'Chennai, TN',
    basicSalary: 30000,
    allowances: 5000,
    deductions: 2000,
    status: 'Present'
  },
  {
    id: 'H01',
    name: 'Priya Sharma',
    email: 'priya@dayflow.com',
    password: 'admin123',
    role: 'HR',
    department: 'HR',
    phone: '9876543211',
    address: 'Chennai, TN'
  },
  {
    id: 'E02',
    name: 'Sarah Lee',
    email: 'sarah@dayflow.com',
    password: 'password123',
    role: 'Employee',
    department: 'Design',
    phone: '9876543212',
    address: 'Bangalore, KA',
    basicSalary: 35000,
    allowances: 4000,
    deductions: 1500,
    status: 'Leave'
  },
  {
    id: 'E03',
    name: 'David Chen',
    email: 'david@dayflow.com',
    password: 'password123',
    role: 'Employee',
    department: 'Engineering',
    phone: '9876543213',
    address: 'Mumbai, MH',
    basicSalary: 32000,
    allowances: 4500,
    deductions: 1800,
    status: 'Absent'
  },
  {
    id: 'E04',
    name: 'Anita Patel',
    email: 'anita@dayflow.com',
    password: 'password123',
    role: 'Employee',
    department: 'Marketing',
    phone: '9876543214',
    address: 'Delhi, DL',
    basicSalary: 28000,
    allowances: 3000,
    deductions: 1000,
    status: 'Present'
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
