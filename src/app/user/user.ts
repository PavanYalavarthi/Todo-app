import { Component, computed, EventEmitter, Input, Output, signal } from '@angular/core';
import { UserModel } from './user.model';

@Component({
  selector: 'app-user',
  imports: [],
  templateUrl: './user.html',
  styleUrl: './user.css',
})
export class User {
  @Input({required: true}) user!: UserModel
  @Input({required: true}) isSelected!: boolean
  @Output() selectedUser = new EventEmitter<string>();

  get imagePath() {
    return 'assets/user-images/' + this.user.id + '.png'
  }

  onSelectUser() {
    this.selectedUser.emit(this.user.id)
  }
}
