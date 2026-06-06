import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Employee {
  id: number;
  name: string;
  department: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div style="padding: 20px; font-family: Arial, sans-serif;">
      <h1>Employee Directory</h1>

      <div *ngIf="employees.length > 0; else noEmployees">
        <table border="1" cellpadding="10" style="border-collapse: collapse; width: 100%; max-width: 600px;">
          <thead>
            <tr style="background-color: #f2f2f2;">
              <th>ID</th>
              <th>Name</th>
              <th>Department</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let emp of employees">
              <td>{{ emp.id }}</td>
              <td>{{ emp.name }}</td>
              <td>{{ emp.department }}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <ng-template #noEmployees>
        <p style="color: red; font-weight: bold; font-size: 1.2em;">No Employees Available</p>
      </ng-template>

      <div style="margin-top: 20px;">
        <button (click)="clearEmployees()" style="padding: 8px 16px; margin-right: 10px; cursor: pointer;">Clear Employees</button>
        <button (click)="resetEmployees()" style="padding: 8px 16px; cursor: pointer;">Reset Employees</button>
      </div>
    </div>
  `,
  styles: [`
    table {
      margin-top: 10px;
    }
    th, td {
      text-align: left;
    }
  `],
})
export class App {
  employees: Employee[] = [
    { id: 1, name: 'John Doe', department: 'Engineering' },
    { id: 2, name: 'Jane Smith', department: 'Marketing' },
    { id: 3, name: 'Mike Ross', department: 'Legal' },
    { id: 4, name: 'Rachel Zane', department: 'HR' }
  ];

  clearEmployees() {
    this.employees = [];
  }

  resetEmployees() {
    this.employees = [
      { id: 1, name: 'John Doe', department: 'Engineering' },
      { id: 2, name: 'Jane Smith', department: 'Marketing' },
      { id: 3, name: 'Mike Ross', department: 'Legal' },
      { id: 4, name: 'Rachel Zane', department: 'HR' }
    ];
  }
}
