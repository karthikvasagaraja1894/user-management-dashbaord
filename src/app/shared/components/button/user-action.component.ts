import { Component, Input, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { User } from '../../../feature/user/models/user.model';

@Component({
  selector: 'app-user-action',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './user-action.component.html',
  styleUrls: ['./user-action.component.css']
})
export class UserActionComponent {
    
  // mode: 'add' | 'edit' | 'delete'
@Input() label: string = '';
@Input() type: 'primary' | 'danger' = 'primary';

@Output() action = new EventEmitter<void>();

  
}