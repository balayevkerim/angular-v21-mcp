import { Injectable } from '@angular/core';
import { Observable, delay, of } from 'rxjs';
import { User } from '../../features/users/models/user.model';

@Injectable({
  providedIn: 'root',
})
export class MockDataService {
  private users: User[] = [
    { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'User' },
    { id: 3, name: 'Bob Johnson', email: 'bob@example.com', role: 'User' },
    { id: 4, name: 'Alice Williams', email: 'alice@example.com', role: 'Manager' },
  ];

  getUsers(): Observable<User[]> {
    return of(this.users).pipe(delay(800)); // Simulate returning array of users with delay
  }

  getUserById(id: number): Observable<User | undefined> {
    const user = this.users.find((u) => u.id === id);
    return of(user).pipe(delay(500));
  }

  updateUser(user: User): Observable<User> {
    const index = this.users.findIndex((u) => u.id === user.id);
    if (index !== -1) {
      this.users[index] = user;
    }
    return of(user).pipe(delay(500));
  }
}
