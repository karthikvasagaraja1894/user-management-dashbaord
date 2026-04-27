import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { User } from '../../feature/user/models/user.model';
import { ApiService } from './api.service';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private usersSubject = new BehaviorSubject<User[]>([]);
  users$ = this.usersSubject.asObservable();

  constructor(private apiService: ApiService) {
    this.loadUsers();  // load on startup
  }

  // fetch from ApiService and push into BehaviorSubject
  loadUsers() {
    this.apiService.getUsers().subscribe(users => {
      this.usersSubject.next(users);
    });
  }

  getUsers(): User[] {
    return this.usersSubject.value;
  }

  getUserById(id: number): User | undefined {
    return this.usersSubject.value.find(u => u.id === id);
  }

  addUser(user: User) {
    this.apiService.addUser(user).subscribe(() => {
      this.loadUsers();  // refresh list after add
    });
  }

  editUser(updatedUser: User) {
    this.apiService.editUser(updatedUser).subscribe(() => {
      this.loadUsers();  // refresh list after edit
    });
  }

  deleteUser(id: number) {
    this.apiService.deleteUser(id).subscribe(() => {
      this.loadUsers();  // refresh list after delete
    });
  }
}