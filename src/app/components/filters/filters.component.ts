import { Component, EventEmitter, Output } from '@angular/core';
import { MONTHS, YEARS } from '../../constants/app.constants';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-filters',
  imports: [CommonModule, FormsModule],
  templateUrl: './filters.component.html',
  styleUrl: './filters.component.css',
})
export class FiltersComponent {

  months = MONTHS;
  years = YEARS;
  selectedMonth = 'ALL';
  selectedYear = 2025;

  @Output() filterChanged = new EventEmitter<any>();

  onFilterChange(): void {
    this.filterChanged.emit({
      month: this.selectedMonth,
      year: this.selectedYear,
    });
  }
}
