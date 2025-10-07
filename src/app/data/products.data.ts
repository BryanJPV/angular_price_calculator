import { Product } from '../models/product.model';

export const PRODUCTS: Product[] = [
    {
        id: 'webapp',
        name: 'Web App',
        basePrice: 1000,
        options: [
            { id: 'token', name: 'Seguridad por Token', price: 200 },
            { id: 'logs', name: 'Módulo de Logs', price: 150 },
            { id: 'admin', name: 'Panel Administrador', price: 400 },
        ]
    },
    {
        id: 'landing',
        name: 'Landing Page',
        basePrice: 500,
        options: [
            { id: 'form', name: 'Formulario con Correo', price: 100 },
            { id: 'chat', name: 'Chat con IA', price: 300 },
            { id: 'seo', name: 'Optimización SEO', price: 200 },
        ]
    }
];