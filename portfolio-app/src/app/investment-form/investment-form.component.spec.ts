
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { InvestmentFormComponent } from './investment-form.component';
import { InvestmentService } from '../core/investment.service';

describe('InvestmentFormComponent', () => {
  let component: InvestmentFormComponent;
  let fixture: ComponentFixture<InvestmentFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [InvestmentFormComponent],
      imports: [ReactiveFormsModule],
      providers: [InvestmentService]
    }).compileComponents();

    fixture = TestBed.createComponent(InvestmentFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the form with 4 controls', () => {
    expect(component.investmentForm.contains('assetType')).toBeTruthy();
    expect(component.investmentForm.contains('quantity')).toBeTruthy();
    expect(component.investmentForm.contains('price')).toBeTruthy();
    expect(component.investmentForm.contains('purchaseDate')).toBeTruthy();
  });
});
