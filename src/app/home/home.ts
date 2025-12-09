import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EmployeeService } from '../employee-service';

import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule, TableModule, ButtonModule, DialogModule, InputTextModule],
  templateUrl: './home.html',
  styleUrls: ['./home.scss']
})
export class Home implements OnInit {

  employees: any[] = [];
  filteredEmployees: any[] = [];
  pagedEmployees: any[] = [];

  searchValue = '';
  currentPage = 1;
  rowsPerPage = 5;
  totalPages = 1;

  dialogVisible = false;
  isEdit = false;

  empData: any = {
    id: null,
    empId: '',
    name: '',
    role: '',
    location: ''
  };

  constructor(private employeeService: EmployeeService) {}

  ngOnInit(): void {
    this.loadData();
  }

  loadData() {
    this.employeeService.getEmployees().subscribe(res => {
      this.employees = res;
      this.filteredEmployees = [...this.employees];
      this.updatePage();
    });
  }

  search() {
    this.filteredEmployees = this.searchValue
      ? this.employees.filter(x =>
          x.name.toLowerCase().includes(this.searchValue.toLowerCase())
        )
      : [...this.employees];

    this.currentPage = 1;
    this.updatePage();
  }

  updatePage() {
    this.totalPages = Math.ceil(this.filteredEmployees.length / this.rowsPerPage);
    const start = (this.currentPage - 1) * this.rowsPerPage;
    this.pagedEmployees = this.filteredEmployees.slice(start, start + this.rowsPerPage);
  }

  nextPage() {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.updatePage();
    }
  }

  prevPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.updatePage();
    }
  }

  openAdd() {
    this.isEdit = false;
    this.dialogVisible = true;
    this.empData = { id: null, empId: '', name: '', role: '', location: '' };
  }

  openEdit(emp: any) {
    this.isEdit = true;
    this.dialogVisible = true;
    this.empData = { ...emp };
  }

  save() {
    if (!this.empData.name || !this.empData.role || !this.empData.location) {
      alert("Please fill all details");
      return;
    }

    if (this.isEdit) {
      this.employeeService.updateEmployee(this.empData.id, this.empData)
        .subscribe(() => {
          this.dialogVisible = false;
          this.loadData();
        });
    } else {
      this.employeeService.createEmployee(this.empData)
        .subscribe(() => {
          this.dialogVisible = false;
          this.loadData();
        });
    }
  }

  delete(id: number) {
    if (confirm("Are you sure to delete?")) {
      this.employeeService.deleteEmployee(id)
        .subscribe(() => this.loadData());
    }
  }
}
