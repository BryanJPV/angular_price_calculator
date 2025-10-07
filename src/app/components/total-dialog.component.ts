import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DialogModule } from 'primeng/dialog';

@Component({
    selector: 'app-total-dialog',
    standalone: true,
    imports: [CommonModule, DialogModule],
    templateUrl: './total-dialog.component.html',
    //styleUrls: ['./total-dialog.component.css']
})
export class TotalDialogComponent {
    @Input() total: number = 0;
    @Input() visible: boolean = false;
    @Output() visibleChange = new EventEmitter<boolean>();

    closeDialog() {
        this.visible = false;
        this.visibleChange.emit(this.visible); // ← notifica al padre
    }
}