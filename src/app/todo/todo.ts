import { Component, Input } from '@angular/core';
import { Task } from "./task/task";
import { NewTask } from "./new-task/new-task";

import TodoService from './todo.services';

@Component({
  selector: 'app-todo',
  imports: [Task, NewTask],
  templateUrl: './todo.html',
  styleUrl: './todo.css',
})
export class Todo {
  isAddingTask = false;
  @Input({required: true}) userId!: string;
  
  constructor(private todoService: TodoService) {}

  get selectedUserTasks() {
    return this.todoService.getUserTasks(this.userId)
  }

  onAddTaskClick() {
    this.isAddingTask = true;
  }

  onAddTaskClose() {
    this.isAddingTask = false
  }
}
