import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ExpenseService } from '../expense.service';
import { RouterModule } from '@angular/router'

@Component({
  selector: 'app-expense-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './view-expense.html',
  styleUrl: './view-expense.css'
})
export class ExpenseListComponent implements OnInit {
  expenses: any[] = [];
  isLoading: boolean = true;

  constructor(
    private expenseService: ExpenseService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.fetchExpenses();
  }

  fetchExpenses(): void {
    this.expenseService.getExpenses().subscribe(
      (response: any) => {
        this.isLoading = false;
        if (response && response.success && Array.isArray(response.expenses)) {
          this.expenses = [...response.expenses];
        }
        this.cdr.detectChanges();
      },
      (error) => {
        this.isLoading = false;
        console.error('Fetch expenses error:', error);
        this.cdr.detectChanges();
      }
    );
  }
}