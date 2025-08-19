import { Component } from '@angular/core';
import { AuthForm } from '../../components/auth-form/auth-form.component';
import { RegistrationForm } from '../../components/registration-form/registration-form';

@Component({
  selector: 'app-auth-page',
  imports: [AuthForm, RegistrationForm],
  templateUrl: './auth-page.html',
  styleUrl: './auth-page.less',
})
export class AuthPage {
  currentTab: 'login' | 'register' = 'login';

  switchTo(tab: 'login' | 'register') {
    this.currentTab = tab;
  }
}
