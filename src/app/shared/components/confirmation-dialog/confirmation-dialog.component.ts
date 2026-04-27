import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-confirmation-dialog',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './confirmation-dialog.component.html',
  styleUrls: ['./confirmation-dialog.component.css']
})
export class ConfirmationDialogComponent {

  @Input() userName: string = '';       // receives user name from parent
  @Input() show: boolean = false;       // controls visibility

  @Output() confirmed = new EventEmitter<void>();  // user clicked Confirm
  @Output() cancelled = new EventEmitter<void>();  // user clicked Cancel
}