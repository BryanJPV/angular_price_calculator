export interface ProductOption {
    id: string;
    name: string;
    price: number;
    selected?: boolean;
}

export interface Product {
    id: string;
    name: string;
    basePrice: number;
    options: ProductOption[];
}