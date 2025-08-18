import { Component, Input } from '@angular/core';
import { TuiCardLarge } from '@taiga-ui/layout';
import { TuiButton, TuiIcon } from '@taiga-ui/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-card',
  imports: [TuiCardLarge, TuiButton, TuiIcon, RouterLink],
  templateUrl: './card.html',
  styleUrl: './card.less',
})
export class Card {
  @Input() imageUrl!: string;
  @Input() price!: number;
  @Input() title!: string;
  @Input() description!: string;
  @Input() views!: number;
  @Input() address!: string;
  @Input() creationDate!: string; // например, "18 августа 2025"
  @Input() userName!: string;

  // Флаги для определения состояния контекста
  @Input() isUserProfile: boolean = false; // Пользователь в профиле
  @Input() isOwner: boolean = false; // Является ли владелец карточки
}
