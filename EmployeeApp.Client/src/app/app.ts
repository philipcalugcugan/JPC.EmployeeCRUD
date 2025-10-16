import { Component, signal, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Employee, EmployeeService } from './services/employee.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('Employee CRUD');

  private readonly employeeService = inject(EmployeeService);
  private readonly employeesSource = toSignal(this.employeeService.getEmployees(), {
    initialValue: [] as Employee[],
  });
  private readonly overrideEmployees = signal<Employee[] | null>(null);
  employees = computed(() => this.overrideEmployees() ?? this.employeesSource());

  // Modal state
  editing = signal<boolean>(false);
  formModel = signal<Employee | null>(null);

  openEdit(emp: Employee) {
    this.formModel.set({ ...emp });
    this.editing.set(true);
  }

  closeModal() {
    this.editing.set(false);
    this.formModel.set(null);
  }

  updateForm<K extends keyof Employee>(key: K, value: Employee[K]) {
    const cur = this.formModel();
    if (!cur) return;
    this.formModel.set({ ...cur, [key]: value } as Employee);
  }

  onDelete(id: number) {
    this.employeeService.deleteEmployee(id).subscribe(() => {
      this.reload();
    });
  }

  onSubmit() {
    const model = this.formModel();
    if (!model) return;
    this.employeeService.updateEmployee(model).subscribe(() => {
      this.closeModal();
      this.reload();
    });
  }

  reload() {
    this.employeeService.getEmployees().subscribe((list) => {
      this.overrideEmployees.set(list);
      // Clear the override shortly after to resume live source on next navigation/refresh
      setTimeout(() => this.overrideEmployees.set(null), 0);
    });
  }
}
