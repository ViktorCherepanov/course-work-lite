import { Component } from '@angular/core';
import { TuiNavigation } from '@taiga-ui/layout';
import { TuiButton, TuiIcon } from '@taiga-ui/core';
import { RouterLink } from '@angular/router';
import { TuiBadge, TuiFade } from '@taiga-ui/kit';

@Component({
  selector: 'app-header',
  imports: [TuiNavigation, TuiButton, RouterLink, TuiIcon, TuiBadge, TuiFade],
  templateUrl: './header.html',
  styleUrl: './header.less',
})
export class Header {}
