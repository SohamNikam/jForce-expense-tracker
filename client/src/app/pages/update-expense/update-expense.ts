import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ExpenseService } from '../expense.service';

@Component({
  selector: 'app-update-expense',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './update-expense.html',
  styleUrl: './update-expense.css'
})
export class UpdateExpenseComponent implements OnInit {
  expenseId: number | null = null;
  expenseName = '';
  amount = '';
  date = '';
  description = '';

  constructor(
    private expenseService: ExpenseService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.promptForExpenseId();
  }

  // Ensure this method is PUBLIC so the HTML template can access it
  public promptForExpenseId(): void {
    const input = prompt('Enter Expense ID to update:');
    
    if (input && !isNaN(Number(input))) {
      this.expenseId = Number(input);
    } else if (input !== null) {
      alert('Please enter a valid numeric Expense ID.');
    }
  }

  public onSubmit(): void {
    if (!this.expenseId) {
      alert('No Expense ID selected. Please enter an Expense ID first.');
      return;
    }

    if (!this.expenseName || !this.amount || !this.date) {
      alert('Please fill in all required fields (Name, Amount, Date).');
      return;
    }

    const payload = {
      expenseName: this.expenseName,
      amount: this.amount,
      date: this.date,
      description: this.description
    };

    this.expenseService.updateExpense(this.expenseId, payload).subscribe({
      next: (res: any) => {
        if (res.success) {
          alert(`Expense #${this.expenseId} updated successfully!`);
          this.router.navigate(['/expenses']);
        } else {
          alert(res.message || 'Failed to update expense');
        }
      },
      error: (err) => {
        console.error('Update error:', err);
        alert(err.error?.message || 'Error updating expense. Ensure ID is valid.');
      }
    });
  }
}