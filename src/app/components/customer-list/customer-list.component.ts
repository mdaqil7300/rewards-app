import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-customer-list',
  imports: [CommonModule, FormsModule],
  templateUrl: './customer-list.component.html',
  styleUrl: './customer-list.component.css',
})
export class CustomerListComponent {
  @Input() customers: any[] = [];

  @Output() customerSelected = new EventEmitter<number>();

  selectedCustomerId = 0;

  onCustomerChange(): void {
    this.customerSelected.emit(Number(this.selectedCustomerId));
  }
}
