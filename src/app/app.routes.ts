import { Routes } from '@angular/router';
import { Layout } from './layout/layout';





export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./auth/login/login').then(m => m.Login)
  },
  {
    path: '',
    component: Layout,
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', loadComponent: () => import('./dashboard/dashboard/dashboard').then(m => m.Dashboard) },
      { path: 'master/country', loadComponent: () => import('./master/country/country').then(m => m.Country) },
      { path: 'master/state', loadComponent: () => import('./master/state/state').then(m => m.State) },
      { path: 'master/city', loadComponent: () => import('./master/city/city').then(m => m.City) },
      { path: 'master/department', loadComponent: () => import('./master/department/department').then(m => m.Department) },
      { path: 'master/designation', loadComponent: () => import('./master/designation/designation').then(m => m.Designation) },
      { path: 'master/role', loadComponent: () => import('./master/role/role').then(m => m.Role) },
      // HRMS Module
      { path: 'hrms/employee', loadComponent: () => import('./hrms/employee/employee').then(m => m.Employee) },
      { path: 'hrms/attendance', loadComponent: () => import('./hrms/attendance/attendance').then(m => m.Attendance) },
      { path: 'hrms/leave', loadComponent: () => import('./hrms/leave/leave').then(m => m.Leave) },
      { path: 'hrms/payroll', loadComponent: () => import('./hrms/payroll/payroll').then(m => m.Payroll) },
      // Accounts Module
      { path: 'accounts/salary-process', loadComponent: () => import('./accounts/salary/salary-process/salary-process').then(m => m.SalaryProcess) },
      { path: 'accounts/payslip', loadComponent: () => import('./accounts/salary/payslip/payslip').then(m => m.Payslip) },
      { path: 'accounts/expenses', loadComponent: () => import('./accounts/expense/expense').then(m => m.Expense) },
      // Reports Module
      { path: 'reports/attendance', loadComponent: () => import('./hrms/attendance/attendance').then(m => m.Attendance) },
      { path: 'reports/payroll', loadComponent: () => import('./reports/payroll/payroll-report/payroll-report').then(m => m.PayrollReport) },
      { path: 'reports/employee', loadComponent: () => import('./reports/employee/employee-report/employee-report').then(m => m.EmployeeReport) },
      // Settings Module
      { path: 'settings/users', loadComponent: () => import('./settings/users//users').then(m => m.Users) },
      { path: 'settings/assign-roles', loadComponent: () => import('./settings/user-role/user-role').then(m => m.UserRole) },
      { path: 'settings/menu-permission', loadComponent: () => import('./settings/permission/permission').then(m => m.Permission) }
    ]
  },
  { path: '**', redirectTo: 'login' }
];
