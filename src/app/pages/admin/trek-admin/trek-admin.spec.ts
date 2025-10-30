import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TrekAdmin } from './trek-admin';

describe('TrekAdmin', () => {
  let component: TrekAdmin;
  let fixture: ComponentFixture<TrekAdmin>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TrekAdmin]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TrekAdmin);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
