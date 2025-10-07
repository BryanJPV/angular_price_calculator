import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PRODUCTS } from './data/products.data';
import { Product } from './models/product.model';

// Importar tus componentes hijos
import { ProductListComponent } from './components/product-list.component';
import { OptionTableComponent } from './components/option-table.component';
import { TotalDialogComponent } from './components/total-dialog.component';

@Component({
    selector: 'app-root',
    standalone: true,
    imports: [CommonModule, ProductListComponent, OptionTableComponent, TotalDialogComponent],
    templateUrl: './app.component.html',
})
export class AppComponent {
    products = PRODUCTS;
    selectedProduct: Product | null = null;
    showDialog = false;
    total = 0;

    onProductSelect(product: Product) {
        this.selectedProduct = { ...product, options: product.options.map(o => ({ ...o })) };
    }

    onCalculate(total: number) {
        this.total = total;
        this.showDialog = true;
    }
}