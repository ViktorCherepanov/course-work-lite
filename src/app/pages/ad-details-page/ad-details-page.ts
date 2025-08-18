import { Component, inject } from '@angular/core';
import {
  TuiAvatar,
  TuiBadge,
  TuiCarousel,
  TuiInputPhone,
  TuiPagination,
} from '@taiga-ui/kit';
import {
  TuiAppearance,
  TuiButton,
  TuiSurface,
  TuiTextfield,
  TuiTitle,
} from '@taiga-ui/core';
import { TuiCard, TuiHeader } from '@taiga-ui/layout';
import { TUI_IS_IOS } from '@taiga-ui/cdk';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-ad-details-page',
  imports: [
    TuiCarousel,
    TuiButton,
    TuiPagination,
    TuiTitle,
    TuiTextfield,
    TuiBadge,
    TuiHeader,
    TuiCard,
    TuiSurface,
    TuiAvatar,
    TuiInputPhone,
    FormsModule,
    TuiAppearance,
  ],
  templateUrl: './ad-details-page.html',
  styleUrl: './ad-details-page.less',
})
export class AdDetailsPage {
  protected index = 1;
  protected readonly items = ['hello', 'hello2', 'hello3'];

  protected navigate(delta: number): void {
    this.index = (this.index + delta) % 3;
  }

  protected readonly isIos = inject(TUI_IS_IOS);

  public value = '+71234567890';

  protected get pattern(): string | null {
    return this.isIos ? '+[0-9-]{1,20}' : null;
  }
}
