import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListAds } from './list-ads';

describe('ListAds', () => {
  let component: ListAds;
  let fixture: ComponentFixture<ListAds>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListAds],
    }).compileComponents();

    fixture = TestBed.createComponent(ListAds);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
