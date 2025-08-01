
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface Investment {
  assetType: string;
  quantity: number;
  price: number;
  purchaseDate: string;
}

@Injectable({ providedIn: 'root' })
export class InvestmentService {
  private investments = new BehaviorSubject<Investment[]>([]);
  investments$ = this.investments.asObservable();

  addInvestment(investment: Investment) {
    const current = this.investments.value;
    this.investments.next([...current, investment]);
  }
}
