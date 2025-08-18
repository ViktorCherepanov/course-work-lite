import { Component } from '@angular/core';
import { Card } from '../card/card';

@Component({
  selector: 'app-list-ads',
  imports: [Card],
  templateUrl: './list-ads.html',
  styleUrl: './list-ads.less',
})
export class ListAds {}
