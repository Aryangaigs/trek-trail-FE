import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TrekDetails } from './trek-details';

describe('TrekDetails', () => {
  let component: TrekDetails;
  let fixture: ComponentFixture<TrekDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TrekDetails]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TrekDetails);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
