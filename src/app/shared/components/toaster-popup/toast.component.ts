import { Component, Input, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-toast',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './toast.component.html',
  styleUrls: ['./toast.component.css']
})
export class ToastComponent {

  @Input() message: string = '';
  @Input() show: boolean = false;

  // ✅ whenever "show" changes to true → start timer
  ngOnChanges(changes: SimpleChanges) {
    if (changes['show']?.currentValue === true) {
      setTimeout(() => {
        this.show = false;
      }, 3000);
    }
  }
}