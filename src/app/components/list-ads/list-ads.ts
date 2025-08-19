import { Component, inject } from '@angular/core';
import { Card } from '../card/card';
import { CardService } from '../../services/card-service/card.service';
import { AsyncPipe } from '@angular/common';
import { AuthService } from '../../services/auth-service/auth.service';
import { combineLatest, map } from 'rxjs';

@Component({
  selector: 'app-list-ads',
  imports: [Card, AsyncPipe],
  templateUrl: './list-ads.html',
  styleUrl: './list-ads.less',
})
export class ListAds {
  private readonly cardService = inject(CardService);
  private readonly authService = inject(AuthService);

  cards$ = this.cardService.getAllCards();

  combined$ = combineLatest([this.cards$, this.authService.userProfile$]).pipe(
    map(([cards, profile]) => {
      const currentUserId = profile?.id ?? null;
      const isUserProfile = !!profile;
      return { cards, currentUserId, isUserProfile };
    }),
  );
  protected readonly Number = Number;
}
