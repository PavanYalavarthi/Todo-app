import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { type TaskModel } from '../task/task.model';
import TodoService from '../todo.services';

@Component({
  selector: 'app-new-task',
  imports: [FormsModule],
  templateUrl: './new-task.html',
  styleUrl: './new-task.css',
})
export class NewTask {
  @Input({required: true}) userId!: string
  @Output() isClosed = new EventEmitter<void>();

  todoService = inject(TodoService);

  newTask:TaskModel = {
    id: "",
    userId: "",
    title: "",
    summary: "",
    dueDate: ""
  }

  onClose() {
    this.isClosed.emit();
  }

  onSubmit() {
    this.todoService.addTask(this.newTask, this.userId);
    this.isClosed.emit();
  }
}
