import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { LoginService } from '../login.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class RegisterComponent {
  username = '';
  password = '';
  email = '';
  fullName = '';

  constructor(
    private loginService: LoginService,
    private router: Router
  ) {}

  onSubmit(): void {
    if (!this.username || !this.password || !this.email || !this.fullName) {
      alert('Please fill in all fields.');
      return;
    }

    const payload = {
      username: this.username,
      password: this.password,
      email: this.email,
      name: this.fullName
    };

    this.loginService.register(payload).subscribe({
      next: (res: any) => {
        if (res.success) {
          alert('Registration successful!');
          this.router.navigate(['/login']);
        } else {
          alert(res.message || 'Registration failed');
        }
      },
      error: (err:any) => {
        console.error('Register error:', err);
        alert('Something went wrong during registration.');
      }
    });
  }
}