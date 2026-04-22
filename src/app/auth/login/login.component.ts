import { Component, OnInit } from '@angular/core';

import { FormBuilder, FormGroup, Validators } from '@angular/forms';

import { Router } from '@angular/router';

import { AuthService } from '../auth.service';

@Component({

  selector: 'app-login',

  templateUrl: './login.component.html',

  styleUrls: ['./login.component.css']

})

export class LoginComponent implements OnInit {

  loginForm!: FormGroup;

  isLoading = false;

  showPassword = false;

  errorMessage = '';

  constructor(

    private readonly fb: FormBuilder,

    private readonly router: Router,

    private readonly authService: AuthService

  ) { }

  ngOnInit(): void {

    this.loginForm = this.fb.group({

      email: ['', [Validators.required, Validators.email]],

      password: ['', [Validators.required, Validators.minLength(8)]]

    });

  }

  get email() { return this.loginForm.get('email')!; }

  get password() { return this.loginForm.get('password')!; }

  togglePassword(): void {

    this.showPassword = !this.showPassword;

  }

  onSubmit(): void {

    if (this.loginForm.invalid) {

      this.loginForm.markAllAsTouched();

      return;

    }

    this.isLoading = true;

    this.errorMessage = '';

    this.authService.login(this.loginForm.value).subscribe({

      next: (response) => {

        this.isLoading = false;

        // response.token and response.user are saved to localStorage by auth.service

        this.router.navigate(['/dashboard/home']);

      },

      error: (err) => {

        this.isLoading = false;

        if (err.status === 401 || err.status === 403) {

          this.errorMessage = 'Invalid email or password.';

        } else if (err.status === 0) {

          this.errorMessage = 'Cannot connect to server. Please try again later.';

        } else {

          this.errorMessage = err.error?.message || 'Login failed. Please try again.';

        }

      }

    });

  }

}




