import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FinalizeReservationComponent } from './finalize-reservation-component';

describe('FinalizeReservationComponent', () => {
  let component: FinalizeReservationComponent;
  let fixture: ComponentFixture<FinalizeReservationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FinalizeReservationComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(FinalizeReservationComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
