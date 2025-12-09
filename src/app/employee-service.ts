import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {

  private baseUrl = 'https://localhost:7198/api/Employee';

  constructor(private http: HttpClient) {}

  getEmployees(): Observable<any> {
    return this.http.get(this.baseUrl);
  }

  createEmployee(data: any): Observable<any> {
    return this.http.post(this.baseUrl, data);
  }

  updateEmployee(id: any, data: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/${id}`, data);
  }

  deleteEmployee(id: any): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }
}