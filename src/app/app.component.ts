import { Component } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { CardModule } from 'primeng/card';
import { FormsModule } from '@angular/forms';

@Component({
    selector: 'app-root',
    standalone: true,
    imports: [ButtonModule, InputTextModule, CardModule, FormsModule], // Importación modular en standalone
    template: `
        <div class="p-m-4">
            <p-card header="Ejemplo con PrimeNG + Angular Standalone" class="p-mb-3">
                <div class="p-fluid">
                    <input type="text" pInputText placeholder="Escribe algo..." [(ngModel)]="texto" />
                    <button pButton type="button" label="Click Me" class="p-mt-3" (click)="onClick()"></button>
                </div>
            </p-card>
        </div>
    `
})
export class AppComponent {
    texto: string = '';

    onClick() {
        alert(`Escribiste: ${this.texto || 'nada'}`);
    }
}