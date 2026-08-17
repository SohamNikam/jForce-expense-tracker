import { Component, OnInit } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ExpenseService } from '../expense.service'; // Adjust path to your service

@Component({
  selector: 'app-add-expense',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './add-expense.html',
  styleUrl: './add-expense.css'
})
export class AddExpenseComponent implements OnInit {
  expenseForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private expenseService: ExpenseService,
    private router: Router
  ) {}

  ngOnInit() {
    this.expenseForm = this.fb.group({
      expenseName: [''],
      amount: [''],
      date: [''],
      description: ['']
    });
  }

  onSubmit() {
    const payload = this.expenseForm.value;
    console.log('Sending expense payload:', payload);

    this.expenseService.addExpense(payload).subscribe(
      (response: any) => {
        if (response.success) {
          alert('Expense added successfully!');
          this.router.navigate(['/expenses']);
        } else {
          alert(`Failed to add expense: ${response.message}`);
        }
      },
      (error) => {
        console.error('Add expense error:', error);
        alert('Failed to add expense. Please check your connection.');
      }
    );
  }
}