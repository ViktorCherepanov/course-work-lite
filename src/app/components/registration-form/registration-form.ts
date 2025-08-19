import { Component, EventEmitter, inject, Output } from '@angular/core';
import { TuiForm } from '@taiga-ui/layout';
import { TuiButton, TuiLink, TuiTextfield, TuiTitle } from '@taiga-ui/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth-service/auth.service';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { catchError, of, tap } from 'rxjs';
import { TuiInputPhone } from '@taiga-ui/kit';

@Component({
  selector: 'app-registration-form',
  imports: [
    TuiForm,
    TuiTitle,
    TuiTextfield,
    TuiButton,
    RouterLink,
    TuiLink,
    ReactiveFormsModule,
    TuiInputPhone,
  ],
  templateUrl: './registration-form.html',
  styleUrl: './registration-form.less',
})
export class RegistrationForm {
  @Output() switchTab = new EventEmitter<'login' | 'register'>();
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  registerForm = new FormGroup({
    fullName: new FormControl('', Validators.required),
    phone: new FormControl(''),
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [
      Validators.required,
      Validators.minLength(6),
    ]),
    confirmPassword: new FormControl('', [
      Validators.required,
      Validators.minLength(6),
    ]),
  });

  errorMessage = '';

  get passwordMismatch(): boolean {
    return (
      this.registerForm.get('password')!.value !==
      this.registerForm.get('confirmPassword')!.value
    );
  }

  onSubmit() {
    if (this.registerForm.invalid || this.passwordMismatch) {
      this.errorMessage = 'Проверьте корректность данных и совпадение паролей';
      return;
    }
    const email = this.registerForm.get('email')?.value || '';
    const password = this.registerForm.get('password')?.value || '';
    const fullName = this.registerForm.get('fullName')?.value || '';
    const phone = this.registerForm.get('phone')?.value || '';

    this.authService
      .register(email, password, fullName, phone)
      .pipe(
        tap(() => {
          // переход после успешной регистрации
          this.router.navigate(['/']);
        }),
        catchError((err) => {
          this.errorMessage = err.message || 'Ошибка регистрации';
          return of(null);
        }),
      )
      .subscribe();
  }

  onSwitch() {
    this.switchTab.emit('login');
  }
}
