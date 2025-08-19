import {
  booleanAttribute,
  Component,
  EventEmitter,
  Input,
  Output,
} from '@angular/core';
import { TuiCardLarge } from '@taiga-ui/layout';
import { TuiButton, TuiIcon } from '@taiga-ui/core';
import { RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';
import { AdType, PlacementType } from '../../interfaces/ICard';

@Component({
  selector: 'app-card',
  imports: [TuiCardLarge, TuiButton, TuiIcon, RouterLink, DatePipe],
  templateUrl: './card.html',
  styleUrl: './card.less',
})
export class Card {
  @Input() title!: string;
  @Input() cost!: number;
  @Input() description!: string;
  @Input() views!: number;
  @Input() address!: string;
  @Input() createDate!: Date;
  @Input() fullNameCreator!: string;
  @Input() phoneNumber!: string;
  @Input() placementType!: PlacementType;
  @Input() adType!: AdType;
  @Input() id!: string;
  @Input({ transform: booleanAttribute }) isUserProfile!: boolean;
  @Input() isOwner!: boolean;

  @Output() delete = new EventEmitter<string>();
  @Output() edit = new EventEmitter<string>();

  onDelete() {
    this.delete.emit(this.id);
  }

  onEdit() {
    this.edit.emit(this.id);
  }
}
