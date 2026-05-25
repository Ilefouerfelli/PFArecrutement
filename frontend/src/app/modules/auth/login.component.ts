import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { finalize } from 'rxjs';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  username = '';
  password = '';
  errorMessage = '';
  loading = false;

  readonly demoAccounts = [
    { label: 'Recruteur', login: 'recruteur', password: 'recruteur123' },
    { label: 'RH', login: 'rh', password: 'rh123' },
    { label: 'Candidat', login: 'candidat', password: 'candidat123' },
    { label: 'Resp. dept', login: 'dept', password: 'dept123' }
  ];

  constructor(private authService: AuthService, private router: Router) {}

  onSubmit() {
    if (!this.username?.trim() || !this.password) {
      this.errorMessage = 'Veuillez saisir identifiant et mot de passe';
      return;
    }
    this.loading = true;
    this.errorMessage = '';
    this.authService
      .login({ username: this.username.trim(), password: this.password })
      .pipe(finalize(() => (this.loading = false)))
      .subscribe({
        next: () => this.router.navigateByUrl('/dashboard'),
        error: (err) => {
          this.errorMessage =
            err.error?.error ?? 'Identifiants invalides. Vérifiez votre identifiant et mot de passe.';
        }
      });
  }

  fillDemo(account: { login: string; password: string }) {
    this.username = account.login;
    this.password = account.password;
    this.errorMessage = '';
  }
}
