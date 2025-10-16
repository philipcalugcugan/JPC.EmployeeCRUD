import { Component, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Employee, EmployeeService } from '../../services/employee.service';
import { Subject, switchMap, startWith } from 'rxjs';

@Component({
  selector: 'app-employees',
  templateUrl: './employees.component.html',
  standalone: false,
})
export class EmployeesComponent {
  private readonly employeeService = inject(EmployeeService);

  private readonly refresh$ = new Subject<void>();
  private readonly employees$ = this.refresh$.pipe(
    startWith(void 0),
    switchMap(() => this.employeeService.getEmployees())
  );
  employees = toSignal(this.employees$, { initialValue: [] as Employee[] });
  isEditing = signal<boolean>(false);
  editingEmployee = signal<Employee | null>(null);
  createModel = signal<{ firstName: string; lastName: string }>({ firstName: '', lastName: '' });

  updateCreate<K extends keyof { firstName: string; lastName: string }>(
    key: K,
    value: { firstName: string; lastName: string }[K]
  ) {
    const cur = this.createModel();
    this.createModel.set({ ...cur, [key]: value } as { firstName: string; lastName: string });
  }

  openEdit(emp: Employee) {
    this.editingEmployee.set({ ...emp });
    this.isEditing.set(true);
  }

  closeEdit() {
    this.isEditing.set(false);
    this.editingEmployee.set(null);
  }

  delete(emp: Employee) {
    this.employeeService.deleteEmployee(emp.id).subscribe(() => this.refresh$.next());
  }

  save(updated: Employee) {
    this.employeeService.updateEmployee(updated).subscribe(() => {
      this.closeEdit();
      this.refresh$.next();
    });
  }

  create() {
    const { firstName, lastName } = this.createModel();
    if (!firstName.trim() || !lastName.trim()) return;
    this.employeeService
      .createEmployee({ firstName: firstName.trim(), lastName: lastName.trim() })
      .subscribe(() => {
        this.createModel.set({ firstName: '', lastName: '' });
        this.refresh$.next();
      });
  }
}
