import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { CheckboxModule } from 'primeng/checkbox';
import { ButtonModule } from 'primeng/button';
import type { Product } from '../models/product.model';
import { CalculatorService } from '../services/calculator.service';
import { FormsModule } from '@angular/forms';

@Component({
    selector: 'app-option-table',
    standalone: true,
    imports: [CommonModule, TableModule, CheckboxModule, ButtonModule, FormsModule],
    templateUrl: './option-table.component.html',
    //styleUrls: ['./option-table.component.css']
})
export class OptionTableComponent {
    @Input() product!: Product;
    @Output() calculate = new EventEmitter<number>();

    constructor(private calculator: CalculatorService) {}

    onCalculate() {
        const total = this.calculator.calculateTotal(this.product);
        this.calculate.emit(total);
    }
}