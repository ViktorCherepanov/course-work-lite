import { Component } from '@angular/core';
import { LoginForm } from '../../components/login-form/login-form';

@Component({
  selector: 'app-auth-page',
  imports: [LoginForm],
  templateUrl: './auth-page.html',
  styleUrl: './auth-page.less',
})
export class AuthPage {}
