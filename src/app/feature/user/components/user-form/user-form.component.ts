// import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { FormsModule, NgForm, FormControl,
//   ReactiveFormsModule, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
// import { ActivatedRoute, Router } from '@angular/router';
// import { UserService } from '../../../../core/services/user.service';
// import { User } from '../../models/user.model';
// import { ToastComponent } from '../../../../shared/components/toaster-popup/toast.component';


// @Component({
//   selector: 'app-user-form',
//   standalone: true,
//   imports: [CommonModule, ReactiveFormsModule, ToastComponent],
//   templateUrl: './user-form.component.html',
//   styleUrls: ['./user-form.component.css']
// })
// export class UserFormComponent implements OnInit {

//   user: User = { id: 0, name: '', email: '' };

//   isEditMode = false;
//   toastMessage='';
//   showToast=false;

//   constructor(
//     private userService: UserService,
//     private route: ActivatedRoute,
//     private router: Router
//   ) {}

//   ngOnInit() {
//     this.buildForm();
//     const id = this.route.snapshot.paramMap.get('id');

//     if (id) {
//       this.isEditMode = true;
//       const existingUser = this.userService.getUserById(+id);
//       if (existingUser) {
//         this.user = { ...existingUser }; // clone
//       }
//     }
//   }

//   onSubmit(form:NgForm) {
//     debugger
//    // 🔴 Stop if form is invalid
//   if (form.invalid) {
//     // mark all fields as touched to show errors
//     Object.values(form.controls).forEach((control: any) => {
//       control.markAsTouched();
//     });
//     return;
//   }
//     if (this.isEditMode) {
//       this.userService.editUser(this.user);
//         this.toastMessage="User updated successfully";
//         this.showToast=true;
//     } else {
//       this.user.id = Date.now();
//       this.userService.addUser(this.user);
//       this.toastMessage="User added successfully";
//       this.showToast=true;
//     }

//     this.router.navigate(['/users']); // redirect
//   }

//   onCancel() {
//     this.router.navigate(['/users']);
//   }
// }

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormControl, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { UserService } from '../../../../core/services/user.service';
import { User } from '../../models/user.model';
import { ToastComponent } from '../../../../shared/components/toaster-popup/toast.component';
import { UserActionComponent } from '../../../../shared/components/button/user-action.component';

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ToastComponent,UserActionComponent],  // ✅ ReactiveFormsModule replaces FormsModule
  templateUrl: './user-form.component.html',
  styleUrls: ['./user-form.component.css']
})
export class UserFormComponent implements OnInit {

  userForm!: FormGroup;
  isEditMode = false;
  editUserId!: number;
  toastMessage = '';
  showToast = false;

  constructor(
    private userService: UserService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    // build form first
    this.buildForm();

    // check if edit mode
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode = true;
      this.editUserId = +id;
      const existingUser = this.userService.getUserById(+id);
      if (existingUser) {
        // patch values into form
        this.userForm.patchValue({
          name: existingUser.name,
          email: existingUser.email
        });
      }
    }
  }

  buildForm() {
    this.userForm = new FormGroup({
      name: new FormControl('', [
        Validators.required,
        Validators.minLength(3),
        Validators.maxLength(30)
      ]),
      email: new FormControl('', [
        Validators.required,
        Validators.email,
        this.duplicateEmailValidator.bind(this)  // custom validator
      ])
    });
  }

  // custom validator — checks for duplicate email
  duplicateEmailValidator(control: AbstractControl): ValidationErrors | null {
    const users = this.userService.getUsers();
    const duplicate = users.find(u =>
      u.email.toLowerCase() === control.value?.toLowerCase() &&
      u.id !== this.editUserId  // ignore current user in edit mode
    );
    return duplicate ? { duplicateEmail: true } : null;
  }

  // shortcut getters — easy access in HTML
  get name() { return this.userForm.get('name')!; }
  get email() { return this.userForm.get('email')!; }

  onSubmit() {
    if (this.userForm.invalid) {
      this.userForm.markAllAsTouched();  // show all errors
      return;
    }

    const formValue = this.userForm.value;

    if (this.isEditMode) {
      this.userService.editUser({ id: this.editUserId, ...formValue });
      this.toastMessage = 'User updated successfully';
    } else {
      this.userService.addUser({ id: Date.now(), ...formValue });
      this.toastMessage = 'User added successfully';
    }

    this.showToast = true;
    this.router.navigate(['/users']);
  }

  onCancel() {
    this.router.navigate(['/users']);
  }
}