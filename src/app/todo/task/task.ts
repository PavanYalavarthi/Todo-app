import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { type TaskModel } from './task.model';
import { DatePipe } from '@angular/common';
import TodoService from '../todo.services';

@Component({
  selector: 'app-task',
  imports: [ DatePipe ],
  templateUrl: './task.html',
  styleUrl: './task.css',
})
export class Task {
  @Input({required: true}) task!:TaskModel
  
  todoService = inject(TodoService);

  onCompleteTask() {
    this.todoService.removeTask(this.task.id);
  }
}
