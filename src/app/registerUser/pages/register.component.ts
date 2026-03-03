import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router,RouterLink } from '@angular/router';
import { registerUser } from '../services/register.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  nombre = '';
  apellido = '';
  username = '';
  password = '';
  correo = '';
  message = '';

  constructor(private router: Router) {}

  async submit(e: Event) {
    e.preventDefault();
    this.message = 'Registrando...';
    try {
      const resp = await registerUser(this.nombre, this.apellido, this.username, this.password, this.correo);
      if (resp.success !== false ) {
        this.message = 'Registro OK. Redirigiendo a login...';
        setTimeout(() => this.router.navigate(['/login']), 900);
      } else {
        this.message =  'Error en registro';
      }
    } catch (err: any) {
      this.message = err?.message || 'Error de red';
    }
  }
}
