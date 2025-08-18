import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FilterAds } from './filter-ads';

describe('FilterAds', () => {
  let component: FilterAds;
  let fixture: ComponentFixture<FilterAds>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FilterAds],
    }).compileComponents();

    fixture = TestBed.createComponent(FilterAds);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
