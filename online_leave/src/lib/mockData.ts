export interface User {
  id: string;
  email: string;
  name: string;
  role: 'employee' | 'manager' | 'admin';
  department: string;
  avatar?: string;
  leaveBalance: {
    casual: number;
    sick: number;
    paid: number;
  };
}

export interface LeaveRequest {
  id: string;
  employeeId: string;
  employeeName: string;
  department: string;
  leaveType: 'casual' | 'sick' | 'paid';
  startDate: string;
  endDate: string;
  reason: string;
  status: 'pending' | 'approved' | 'rejected';
  managerComment?: string;
  createdAt: string;
}

export const mockUsers: User[] = [
  {
    id: '1',
    email: 'john.employee@company.com',
    name: 'John Smith',
    role: 'employee',
    department: 'Engineering',
    leaveBalance: { casual: 10, sick: 8, paid: 15 },
  },
  {
    id: '2',
    email: 'sarah.manager@company.com',
    name: 'Sarah Johnson',
    role: 'manager',
    department: 'Engineering',
    leaveBalance: { casual: 12, sick: 10, paid: 20 },
  },
  {
    id: '3',
    email: 'admin@company.com',
    name: 'Admin User',
    role: 'admin',
    department: 'HR',
    leaveBalance: { casual: 15, sick: 12, paid: 25 },
  },
  {
    id: '4',
    email: 'mike.dev@company.com',
    name: 'Mike Chen',
    role: 'employee',
    department: 'Engineering',
    leaveBalance: { casual: 8, sick: 6, paid: 12 },
  },
  {
    id: '5',
    email: 'lisa.design@company.com',
    name: 'Lisa Wang',
    role: 'employee',
    department: 'Design',
    leaveBalance: { casual: 9, sick: 7, paid: 14 },
  },
];

export const mockLeaveRequests: LeaveRequest[] = [
  {
    id: '1',
    employeeId: '1',
    employeeName: 'John Smith',
    department: 'Engineering',
    leaveType: 'casual',
    startDate: '2024-01-15',
    endDate: '2024-01-17',
    reason: 'Family vacation',
    status: 'pending',
    createdAt: '2024-01-10',
  },
  {
    id: '2',
    employeeId: '4',
    employeeName: 'Mike Chen',
    department: 'Engineering',
    leaveType: 'sick',
    startDate: '2024-01-20',
    endDate: '2024-01-21',
    reason: 'Medical appointment',
    status: 'pending',
    createdAt: '2024-01-12',
  },
  {
    id: '3',
    employeeId: '5',
    employeeName: 'Lisa Wang',
    department: 'Design',
    leaveType: 'paid',
    startDate: '2024-01-25',
    endDate: '2024-01-30',
    reason: 'Annual leave',
    status: 'approved',
    managerComment: 'Approved. Enjoy your vacation!',
    createdAt: '2024-01-08',
  },
  {
    id: '4',
    employeeId: '1',
    employeeName: 'John Smith',
    department: 'Engineering',
    leaveType: 'sick',
    startDate: '2024-01-05',
    endDate: '2024-01-06',
    reason: 'Not feeling well',
    status: 'approved',
    managerComment: 'Get well soon!',
    createdAt: '2024-01-04',
  },
];

export const departments = ['Engineering', 'Design', 'Marketing', 'HR', 'Finance', 'Sales'];

export const leaveTypes = [
  { value: 'casual', label: 'Casual Leave', color: 'bg-primary' },
  { value: 'sick', label: 'Sick Leave', color: 'bg-warning' },
  { value: 'paid', label: 'Paid Leave', color: 'bg-success' },
] as const;
