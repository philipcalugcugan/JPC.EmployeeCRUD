import { Component, EventEmitter, Input, Output, signal } from '@angular/core';
import { Employee } from '../../services/employee.service';

@Component({
  selector: 'app-employee-edit-modal',
  templateUrl: './employee-edit-modal.component.html',
  standalone: false,
})
export class EmployeeEditModalComponent {
  @Input() set employee(value: Employee) {
    this.model.set({ ...value });
  }

  @Output() save = new EventEmitter<Employee>();
  @Output() cancel = new EventEmitter<void>();

  model = signal<Employee | null>(null);

  update<K extends keyof Employee>(key: K, value: Employee[K]) {
    const cur = this.model();
    if (!cur) return;
    this.model.set({ ...cur, [key]: value } as Employee);
  }

  onSubmit() {
    const cur = this.model();
    if (!cur) return;
    this.save.emit(cur);
  }
}
