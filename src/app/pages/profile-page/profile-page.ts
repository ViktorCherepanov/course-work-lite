import { Component } from '@angular/core';
import {
  TuiAppearance,
  TuiButton,
  TuiIcon,
  TuiTextfield,
} from '@taiga-ui/core';
import { TuiCard, TuiHeader } from '@taiga-ui/layout';
import { TuiAvatar, TuiPassword, TuiTooltip } from '@taiga-ui/kit';
import { RouterLink } from '@angular/router';
import { Card } from '../../components/card/card';

@Component({
  selector: 'app-profile-page',
  imports: [
    TuiAppearance,
    TuiCard,
    TuiHeader,
    TuiAvatar,
    TuiTextfield,
    TuiButton,
    TuiIcon,
    TuiPassword,
    TuiTooltip,
    RouterLink,
    Card,
  ],
  templateUrl: './profile-page.html',
  styleUrl: './profile-page.less',
})
export class ProfilePage {}
