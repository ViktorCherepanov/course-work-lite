import { Component, inject } from '@angular/core';
import { TuiNavigation } from '@taiga-ui/layout';
import { TuiButton, TuiIcon, TuiLoader } from '@taiga-ui/core';
import { Router, RouterLink } from '@angular/router';
import { TuiBadge, TuiFade } from '@taiga-ui/kit';
import { AuthService } from '../../services/auth-service/auth.service';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-header',
  imports: [
    TuiNavigation,
    TuiButton,
    RouterLink,
    TuiIcon,
    TuiBadge,
    TuiFade,
    AsyncPipe,
    TuiLoader,
  ],
  templateUrl: './header.html',
  styleUrl: './header.less',
})
export class Header {
  private readonly authService = inject(AuthService);
  private router = inject(Router);

  readonly isAuth$ = this.authService.isAuthenticated();

  constructor() {
    this.isAuth$.subscribe((val) => console.log('HEADER isAuth$', val));
  }

  onLogout() {
    this.authService.logout().subscribe({
      next: () => {
        this.router.navigate(['/auth']);
      },
      error: (err) => {
        console.error('Ошибка при выходе:', err);
      },
    });
  }
}
