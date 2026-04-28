import { Component, EventEmitter, Input, Output } from '@angular/core';
import { User } from '../../models/user.model';
import { UserActionComponent } from '../../../../shared/components/button/user-action.component';

@Component({
  selector: 'app-user-item',
  standalone: true,
  imports:[UserActionComponent],
  templateUrl: './user-item.component.html',
  styleUrls: ['./user-item.component.css']
})
export class UserItemComponent {

@Input() user!: User;
@Input()isAdmin: boolean = false;

@Output() edit = new EventEmitter<User>();
@Output() delete = new EventEmitter<User>();
}