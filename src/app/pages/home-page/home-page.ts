import { Component } from '@angular/core';
import { ListAds } from '../../components/list-ads/list-ads';
import { FilterAds } from '../../components/filter-ads/filter-ads';

@Component({
  selector: 'app-home-page',
  imports: [ListAds, FilterAds],
  templateUrl: './home-page.html',
  styleUrl: './home-page.less',
})
export class HomePage {}
