import { Component, inject, OnInit } from '@angular/core';
import {
  TuiAppearance,
  TuiButton,
  TuiError,
  TuiIcon,
  TuiTextfield,
  TuiTitle,
} from '@taiga-ui/core';
import { TuiCard, TuiForm, TuiHeader } from '@taiga-ui/layout';
import {
  TuiInputNumber,
  TuiRadioList,
  TuiTextarea,
  TuiTextareaLimit,
} from '@taiga-ui/kit';
import {
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { CardService } from '../../services/card-service/card.service';
import { PlacementType } from '../../interfaces/ICard';
import {
  AuthService,
  UserProfile,
} from '../../services/auth-service/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-create-ad-page',
  imports: [
    TuiTextfield,
    TuiHeader,
    TuiTitle,
    TuiCard,
    TuiForm,
    FormsModule,
    TuiTextarea,
    TuiTextareaLimit,
    TuiAppearance,
    TuiButton,
    TuiIcon,
    ReactiveFormsModule,
    TuiError,
    TuiRadioList,
    TuiInputNumber,
  ],
  templateUrl: './create-ad-page.html',
  styleUrl: './create-ad-page.less',
})
export class CreateAdPage implements OnInit {
  private readonly cardService = inject(CardService);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  placementTypes = Object.values(PlacementType);
  adTypes = ['Продажа', 'Аренда'];

  createAdForm!: FormGroup;
  currentUserProfile: UserProfile | null = null;

  ngOnInit() {
    this.createAdForm = new FormGroup({
      title: new FormControl('', Validators.required),
      adType: new FormControl(null, Validators.required),
      placementType: new FormControl(null, Validators.required),
      cost: new FormControl(null, [Validators.required, Validators.min(0)]),
      description: new FormControl('', [
        Validators.required,
        Validators.minLength(3),
      ]),
      address: new FormControl('', Validators.required),
    });

    this.authService.userProfile$.subscribe((profile) => {
      this.currentUserProfile = profile;
    });
  }

  onSubmit() {
    if (this.createAdForm.invalid || !this.currentUserProfile) {
      this.createAdForm.markAllAsTouched();
      return;
    }

    const formValue = this.createAdForm.value;
    const newCard = {
      ...formValue,
      createDate: new Date(),
      photos: '',
      creatorFullName: this.currentUserProfile.fullName,
      phoneNumber: this.currentUserProfile.phoneNumber ?? '',
      creatorId: this.currentUserProfile.id,
    };

    this.cardService.createCard(newCard).subscribe({
      next: (id) => {
        this.createAdForm.reset();
        this.router.navigate(['/']);
      },
      error: (err) => {
        console.error('Ошибка создания карточки', err);
      },
    });
  }
}
