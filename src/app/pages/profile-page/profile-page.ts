import { Component, inject, OnInit } from '@angular/core';
import {
  TuiAppearance,
  TuiButton,
  TuiIcon,
  TuiTextfield,
} from '@taiga-ui/core';
import { TuiCard, TuiHeader } from '@taiga-ui/layout';
import { TuiAvatar, TuiPassword, TuiTooltip } from '@taiga-ui/kit';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth-service/auth.service';
import { AsyncPipe, DatePipe } from '@angular/common';
import { BehaviorSubject, of, switchMap } from 'rxjs';
import { CardService } from '../../services/card-service/card.service';
import { Card } from '../../components/card/card';
import { ICard } from '../../interfaces/ICard';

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
    AsyncPipe,
    DatePipe,
    Card,
  ],
  templateUrl: './profile-page.html',
  styleUrl: './profile-page.less',
})
export class ProfilePage implements OnInit {
  private readonly authService = inject(AuthService);
  private readonly cardService = inject(CardService);
  private readonly router = inject(Router);

  protected userProfileData$ = this.authService.userProfile$;

  private cardsSubject = new BehaviorSubject<ICard[]>([]);
  protected cards$ = this.cardsSubject.asObservable();

  ngOnInit(): void {
    this.authService.userProfile$
      .pipe(
        switchMap((profile) =>
          profile ? this.cardService.getCardsByUserId(profile.id) : of([]),
        ),
      )
      .subscribe((cards) => {
        console.log('cards:', cards, Array.isArray(cards));
        this.cardsSubject.next(cards);
      });
  }

  deleteCard(cardId: string) {
    this.cardService.deleteCard(cardId).subscribe({
      next: () => {
        const updatedCards = this.cardsSubject
          .getValue()
          .filter((card) => card.id !== cardId);
        this.cardsSubject.next(updatedCards);
        console.log('Карточка удалена');
      },
      error: (err) => {
        console.error('Ошибка удаления:', err);
      },
    });
  }

  editCard(cardId: string) {
    this.router.navigate(['/create-new-ad'], { queryParams: { id: cardId } });
  }
}
