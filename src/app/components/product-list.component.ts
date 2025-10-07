import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ListboxModule } from 'primeng/listbox';
import { Product } from '../models/product.model';

@Component({
    selector: 'app-product-list',
    standalone: true,
    imports: [CommonModule, ListboxModule],
    template: `
        <p-listbox
            [options]="products"
            optionLabel="name"
            (onChange)="selectProduct.emit($event.value)">
        </p-listbox>
    `,
    //styleUrls: ['./app-product-list.component.css']
})
export class ProductListComponent {
    @Input() products: Product[] = [];
    @Output() selectProduct = new EventEmitter<Product>();
}