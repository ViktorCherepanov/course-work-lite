import { Component, EventEmitter, inject, Output } from '@angular/core';
import { TuiButton, TuiLink, TuiTextfield, TuiTitle } from '@taiga-ui/core';
import { TuiForm } from '@taiga-ui/layout';
import { Router, RouterLink } from '@angular/router';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { AuthService } from '../../services/auth-service/auth.service';
import { catchError, of, tap } from 'rxjs';

@Component({
  selector: 'app-auth-form',
  imports: [
    TuiTextfield,
    TuiForm,
    TuiButton,
    TuiTitle,
    TuiLink,
    RouterLink,
    ReactiveFormsModule,
  ],
  templateUrl: './auth-form.component.html',
  styleUrl: './auth-form.component.less',
})
export class AuthForm {
  @Output() switchTab = new EventEmitter<'login' | 'register'>();
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  public errorMessage = '';

  loginForm = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required]),
  });

  onSubmit() {
    if (this.loginForm.invalid) {
      this.errorMessage = 'Пожалуйста, заполните форму корректно';
      return;
    }
    const email = this.loginForm.get('email')?.value || '';
    const password = this.loginForm.get('password')?.value || '';

    this.authService
      .login(email, password)
      .pipe(
        tap(() => this.router.navigate(['/'])),
        catchError((err) => {
          this.errorMessage = err.message || 'Ошибка входа';
          return of(null);
        }),
      )
      .subscribe();
  }

  onSwitch() {
    this.switchTab.emit('register');
  }
}
