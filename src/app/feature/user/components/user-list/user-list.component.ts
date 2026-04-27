import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserService } from '../../../../core/services/user.service';
import { User } from '../../models/user.model';
import { ToastComponent } from '../../../../shared/components/toaster-popup/toast.component';
import { Router } from '@angular/router';
import { UserItemComponent } from '../user-item/user-item.component';
import { Observable } from 'rxjs';
import { EmptyStateComponent } from '../../../../shared/components/empty-state/empty-state.component';
import { ConfirmationDialogComponent } from '../../../../shared/components/confirmation-dialog/confirmation-dialog.component';
import { SearchPipe } from '../../../../core/pipes/search.pipe';
import { FormsModule } from '@angular/forms';
import { PaginatePipe } from '../../../../core/pipes/paginate.pipe';


@Component({
  selector: 'app-user-list',
  standalone:true,
  imports:[CommonModule, ToastComponent,FormsModule,UserItemComponent,EmptyStateComponent,
    ConfirmationDialogComponent,SearchPipe,PaginatePipe],
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.css']
})
export class UserListComponent {


 users$!: Observable<User[]>;
     selectedUser!: User;
    mode: 'add' | 'edit' | 'delete' = 'add';
    showToast=false;
    toastMessage='';
    showDialog=false;
    selectedUserId!: number;
  selectedUserName = '';
    searchTerm='';
    currentPage=1;
    pageSize=5;
     Math = Math; 

  constructor(private userService: UserService,
    private router:Router
  ) {
     this.users$=this.userService.users$;
  }
 
  ngOnInit() {
    // subscribe to live data stream
    // this.userService.users$.subscribe(data => {
    //   this.users = data;
    // });

    ///async usage
    
  }
   
  
   
onEdit(user: User) {
  this.router.navigate(['/edit-user', user.id]);

}


onDeleteRequest(user: User) {
    this.selectedUserId =user.id;
    this.selectedUserName = user.name; 
    this.showDialog = true;
  }

   onConfirmDelete() {
    this.userService.deleteUser(this.selectedUserId);
    this.toastMessage = 'User deleted successfully';
    this.showToast = true;
    this.showDialog = false;
    
  }

   onCancelDelete() {
    this.showDialog = false;
  }
  // total pages calculation
  getTotalPages(totalItems: number): number {
    return Math.ceil(totalItems / this.pageSize);
  }

  // generates array of page numbers [1, 2, 3...]
  getPageNumbers(totalItems: number): number[] {
    const total = this.getTotalPages(totalItems);
    return Array.from({ length: total }, (_, i) => i + 1);
  }

  goToPage(page: number, totalItems: number) {
    const total = this.getTotalPages(totalItems);
    if (page < 1 || page > total) return;  // boundary check
    this.currentPage = page;
  }

  // reset to page 1 when search changes
  onSearchChange() {
    this.currentPage = 1;
  }
}