import { Injectable } from '@angular/core';
import { Product } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class CalculatorService {
    calculateTotal(selectedProduct: Product): number {
        const optionsTotal = selectedProduct.options
            .filter(o => o.selected)
            .reduce((sum, o) => sum + o.price, 0);

        return selectedProduct.basePrice + optionsTotal;
    }
}