import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ExpenseService {
  private apiUrl = 'http://localhost:3000/expense';

  constructor(private http: HttpClient) {}

  addExpense(payload: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/add`, payload, {
      withCredentials: true
    });
  }

  getExpenses(): Observable<any> {
    return this.http.get(`${this.apiUrl}/get/all`, {
      withCredentials: true 
    });
  }

  updateExpense(expenseId: number, payload: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/update/${expenseId}`, payload, {
      withCredentials: true
    });
  }
}