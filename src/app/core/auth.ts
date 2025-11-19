import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';

export interface UserModel {
  id: number;
  name: string;
  email: string;
  password: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private LS_KEY = 'products_app_users';
  private currentUserKey = 'products_app_current_user';

  private loadUsers(): UserModel[] {
    const raw = localStorage.getItem(this.LS_KEY);
    return raw ? JSON.parse(raw) : [];
  }
  private saveUsers(users: UserModel[]) {
    localStorage.setItem(this.LS_KEY, JSON.stringify(users));
  }

  register(name: string, email: string, password: string): Observable<UserModel> {
    const users = this.loadUsers();
    if (users.find(u => u.email === email)) {
      return throwError(() => new Error('Email already registered'));
    }
    const user: UserModel = {
      id: Date.now(),
      name,
      email,
      password
    };
    users.push(user);
    this.saveUsers(users);
    // auto-login
    localStorage.setItem(this.currentUserKey, JSON.stringify(user));
    return of(user);
  }

  login(email: string, password: string): Observable<UserModel> {
    const users = this.loadUsers();
    const found = users.find(u => u.email === email && u.password === password);
    if (!found) return throwError(() => new Error('Invalid email or password'));
    localStorage.setItem(this.currentUserKey, JSON.stringify(found));
    return of(found);
  }

  logout() {
    localStorage.removeItem(this.currentUserKey);
  }

  getCurrentUser(): UserModel | null {
    const raw = localStorage.getItem(this.currentUserKey);
    return raw ? JSON.parse(raw) : null;
  }
}
