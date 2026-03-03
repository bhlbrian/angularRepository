import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink  } from '@angular/router';
import { loginUser } from '../services/auth.service';



@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink  ],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  username = '';
  password = '';
  message = '';

  constructor(private router: Router) {}

  async submit(e: Event) {
    e.preventDefault();
    this.message = 'Enviando...';
    try {
      const resp = await loginUser(this.username, this.password);
      if (resp.success) {
        this.message = 'Login correcto';
        if (resp.token) localStorage.setItem('auth_token', resp.token);
        setTimeout(() => this.router.navigate(['/register']), 300);
      } else {
        this.message = resp.message || 'Credenciales inválidas';
      }
    } catch (err: any) {
      this.message = err?.message || 'Error de red';
    }
  }
}
