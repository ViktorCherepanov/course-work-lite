import { Component } from '@angular/core';
import { TuiSearch } from '@taiga-ui/layout';
import { TuiTextfield } from '@taiga-ui/core';

@Component({
  selector: 'app-filter-ads',
  imports: [TuiSearch, TuiTextfield],
  templateUrl: './filter-ads.html',
  styleUrl: './filter-ads.less',
})
export class FilterAds {}
