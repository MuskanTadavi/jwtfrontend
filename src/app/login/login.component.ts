import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../core/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  loginForm: FormGroup;
  errorMessage = '';
  message: string = '';        // 👈 success message
  
  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }

  // login() {
  //   if (this.loginForm.invalid) {
  //     return;
  //   }

  //   this.authService.login(this.loginForm.value).subscribe({
  //     next: (res) => {
  //       localStorage.setItem('token', res.token);
  //       this.message = 'Login successful';
  //     },
  //     error: () => {
  //       this.errorMessage = 'Invalid email or password';
  //     }
  //   });
  login() {
    if (this.loginForm.invalid) {
      return;
    }
  
    console.log('LOGIN CLICKED');
  
    this.authService.login(this.loginForm.value).subscribe({
      next: (res: any) => {
        console.log('LOGIN SUCCESS RESPONSE:', res);
  
        localStorage.setItem('token', res.token);
  
        this.message = 'Login successful';
        this.errorMessage = '';
      },
      error: (err) => {
        console.log('LOGIN ERROR:', err);
        this.errorMessage = 'Invalid email or password';
        this.message = '';
      }
    });
  }

  
}
