import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../core/auth.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {

  registerForm: FormGroup;
  message = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.registerForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }

  register() {
    console.log(this.registerForm.value);
    if (this.registerForm.invalid) {
      return;
    }

    // this.authService.register(this.registerForm.value)
    //   .subscribe({
    //     next: () => {
    //       this.message = 'Registration successful';
    //       this.router.navigate(['/login']);
    //     },
    //     error: () => {
    //       this.message = 'User already exists';
    //     }
    //   });
    this.authService.register(this.registerForm.value)
    .subscribe({
      next: (res: any) => {
        this.message = res.message;
        this.router.navigate(['/login']);
      },
      error: (err) => {
        if (err.status === 409) {
          this.message = err.error.message; // User already exists
        } else {
          this.message = 'Registration failed';
        }
      }
    });
  

    

  }
}

