import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { User } from '../../feature/user/models/user.model';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  // mock data lives here now
  private mockUsers: User[] = [
    { id: 1, name: 'Karthik', email: 'karthik@mail.com' },
    { id: 2, name: 'Raja', email: 'raja@mail.com' },
    {id:3, name:'Sakthi',email:'sakthi@gmail.com'},
    {id:4, name:'test',email:'test@gmail.com'}
  ];

  // GET all users
  getUsers(): Observable<User[]> {
    return of([...this.mockUsers]);  // of() wraps plain data into Observable
  }

  // GET single user
  getUserById(id: number): Observable<User | undefined> {
    const user = this.mockUsers.find(u => u.id === id);
    return of(user);
  }

  // POST — add user
  addUser(user: User): Observable<User> {
    this.mockUsers.push(user);
    return of(user);
  }

  // PUT — edit user
  editUser(updatedUser: User): Observable<User> {
    this.mockUsers = this.mockUsers.map(u =>
      u.id === updatedUser.id ? updatedUser : u
    );
    return of(updatedUser);
  }

  // DELETE — delete user
  deleteUser(id: number): Observable<number> {
    this.mockUsers = this.mockUsers.filter(u => u.id !== id);
    return of(id);
  }
}