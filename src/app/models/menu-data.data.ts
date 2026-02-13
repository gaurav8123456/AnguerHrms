import { Injectable } from '@angular/core';
import { MenuItem } from './menu.model';

@Injectable({ providedIn: 'root' })
export class MenuDataService {
  constructor() {}

  getMenu(): MenuItem[] {
    return [
      { title: 'Dashboard', icon: 'pi-home', route: '/dashboard' },

      {
        title: 'Master',
        icon: 'pi-database',
        children: [
          { title: 'Country Master', icon: 'pi-globe', route: '/master/country' },
          { title: 'State Master', icon: 'pi-map', route: '/master/state' },
          { title: 'City Master', icon: 'pi-building', route: '/master/city' },
          { title: 'Department Master', icon: 'pi-sitemap', route: '/master/department' },
          { title: 'Designation Master', icon: 'pi-briefcase', route: '/master/designation' },
          { title: 'Role Master', icon: 'pi-shield', route: '/master/role' }
        ]
      },

      {
        title: 'HRMS',
        icon: 'pi-users',
        children: [
          { title: 'Employee Register', icon: 'pi-id-card', route: '/hrms/employee' },
          { title: 'Attendance', icon: 'pi-calendar', route: '/hrms/attendance' },
          { title: 'Leave Management', icon: 'pi-send', route: '/hrms/leave' },
          { title: 'Payroll', icon: 'pi-wallet', route: '/hrms/payroll' }
        ]
      },

      {
        title: 'Accounts',
        icon: 'pi-money-bill',
        children: [
          { title: 'Salary Process', icon: 'pi-calculator', route: '/accounts/salary-process' },
          { title: 'Employee Payslip', icon: 'pi-file', route: '/accounts/payslip' },
          { title: 'Expenses', icon: 'pi-credit-card', route: '/accounts/expenses' }
        ]
      },

      {
        title: 'Reports',
        icon: 'pi-chart-bar',
        children: [
          { title: 'Attendance Report', icon: 'pi-chart-line', route: '/reports/attendance' },
          { title: 'Payroll Report', icon: 'pi-chart-pie', route: '/reports/payroll' },
          { title: 'Employee Report', icon: 'pi-chart-bar', route: '/reports/employee' }
        ]
      },

      {
        title: 'Settings',
        icon: 'pi-cog',
        children: [
          { title: 'Users', icon: 'pi-user-edit', route: '/settings/users' },
          { title: 'Assign Roles', icon: 'pi-key', route: '/settings/assign-roles' },
          { title: 'Menu Permission', icon: 'pi-lock', route: '/settings/menu-permission' }
        ]
      }
    ];
  }
}
