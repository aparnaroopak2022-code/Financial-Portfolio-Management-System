
import { Component } from '@angular/core';
import { ChartData, ChartType } from 'chart.js';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent {
  public pieChartData: ChartData<'pie', number[], string | string[]> = {
    labels: ['Stocks', 'Bonds', 'Gold'],
    datasets: [{ data: [50, 30, 20] }]
  };

  public lineChartData: ChartData<'line'> = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr'],
    datasets: [
      { label: 'Portfolio', data: [100, 105, 103, 110] },
      { label: 'Benchmark', data: [100, 102, 101, 108] }
    ]
  };
}
