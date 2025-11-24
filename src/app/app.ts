import { Component, signal } from '@angular/core';
import { Header } from './header/header.component';
import { DUMMY_USERS } from './dummy-data/users';
import { Todo } from "./todo/todo";
import { type UserModel } from './user/user.model';
import { User } from './user/user';


@Component({
  selector: 'app-root',
  imports: [Header, User, Todo],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('todo-app');
  users: UserModel[] = DUMMY_USERS;
  selectedUserId?: string; 

  get selectedUser() {
    return this.users.find(user => user.id == this.selectedUserId)
  }
  onUserSelected(id: string) {
    this.selectedUserId = id;
  }
}
