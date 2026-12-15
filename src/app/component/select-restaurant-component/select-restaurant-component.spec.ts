import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SelectRestaurantComponent } from './select-restaurant-component';

describe('SelectRestaurantComponent', () => {
  let component: SelectRestaurantComponent;
  let fixture: ComponentFixture<SelectRestaurantComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SelectRestaurantComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(SelectRestaurantComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
