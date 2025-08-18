import { Component } from '@angular/core';
import {
  TuiAppearance,
  TuiButton,
  TuiGroup,
  TuiIcon,
  TuiTextfield,
  TuiTitle,
} from '@taiga-ui/core';
import { TuiCard, TuiForm, TuiHeader } from '@taiga-ui/layout';
import {
  TuiBlock,
  TuiChevron,
  TuiComboBox,
  TuiDataListWrapper,
  TuiFilterByInputPipe,
  TuiRadio,
  TuiTextarea,
  TuiTextareaLimit,
} from '@taiga-ui/kit';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-create-ad-page',
  imports: [
    TuiTextfield,
    TuiHeader,
    TuiTitle,
    TuiCard,
    TuiForm,
    TuiBlock,
    TuiGroup,
    TuiRadio,
    TuiChevron,
    TuiComboBox,
    TuiDataListWrapper,
    TuiFilterByInputPipe,
    FormsModule,
    TuiTextarea,
    TuiTextareaLimit,
    TuiAppearance,
    TuiButton,
    TuiIcon,
  ],
  templateUrl: './create-ad-page.html',
  styleUrl: './create-ad-page.less',
})
export class CreateAdPage {
  protected readonly items = [
    'Darth Vader',
    'Luke Skywalker',
    'Princess Leia',
    'Han Solo',
    'Obi-Wan Kenobi',
    'Yoda',
  ] as const;

  protected value: string | null = this.items[0];
}
