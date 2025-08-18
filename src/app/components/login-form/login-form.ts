import { Component } from '@angular/core';
import { TuiButton, TuiLink, TuiTextfield, TuiTitle } from '@taiga-ui/core';
import { TuiForm } from '@taiga-ui/layout';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-login-form',
  imports: [TuiTextfield, TuiForm, TuiButton, TuiTitle, TuiLink, RouterLink],
  templateUrl: './login-form.html',
  styleUrl: './login-form.less',
})
export class LoginForm {}
