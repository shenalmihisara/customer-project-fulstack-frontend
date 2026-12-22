import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AllCustomer } from './all-customer';

describe('AllCustomer', () => {
  let component: AllCustomer;
  let fixture: ComponentFixture<AllCustomer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AllCustomer],
    }).compileComponents();

    fixture = TestBed.createComponent(AllCustomer);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
