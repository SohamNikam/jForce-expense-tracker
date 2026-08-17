import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login';
import { RegisterComponent } from './pages/register/register';
import { WelcomeComponent } from './pages/welcome/welcome';
import { AddExpenseComponent } from './pages/add-expense/add-expense';
import { ExpenseListComponent } from './pages/view-expense/view-expense';
import { UpdateExpenseComponent } from './pages/update-expense/update-expense';

export const routes: Routes = [
  { path: '', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
//   { path: 'Logout', component },
  { path: 'welcome', component: WelcomeComponent },
  { path: 'add-expense', component: AddExpenseComponent },
  { path: 'view-expense', component: ExpenseListComponent },
  { path: 'update-expense', component: UpdateExpenseComponent }
];