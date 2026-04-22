import { Component, OnInit } from '@angular/core';

import { FormBuilder, FormGroup, Validators, AbstractControl, ValidationErrors } from '@angular/forms';

import { Router } from '@angular/router';

import { AuthService } from '../auth.service';

function nameValidator(control: AbstractControl): ValidationErrors | null {

  const value: string = control.value || '';

  if (!value) return null;

  const valid = /^[A-Z][a-zA-Z]*$/.test(value.trim());

  return valid ? null : { invalidName: true };

}

function passwordValidator(control: AbstractControl): ValidationErrors | null {

  const v: string = control.value || '';

  if (!v) return null;

  if (v.length < 8 || v.length > 16) return { passwordLength: true };

  if (!/[A-Z]/.test(v)) return { missingUpper: true };

  if (!/[a-z]/.test(v)) return { missingLower: true };

  if (!/\d/.test(v)) return { missingDigit: true };

  if (!/[^A-Za-z0-9]/.test(v)) return { missingSpecial: true };

  return null;

}

function passwordMatchValidator(group: AbstractControl): ValidationErrors | null {

  const pass = group.get('password')?.value;

  const confirm = group.get('confirmPassword')?.value;

  if (!confirm) return null;

  return pass === confirm ? null : { passwordMismatch: true };

}

@Component({

  selector: 'app-register',

  templateUrl: './register.component.html',

  styleUrls: ['./register.component.css']

})

export class RegisterComponent implements OnInit {

  registerForm!: FormGroup;

  isLoading = false;

  showPassword = false;

  showConfirm = false;

  errorMessage = '';
  successMessage ='';

  constructor(

    private readonly fb: FormBuilder,

    private readonly router: Router,

    private readonly authService: AuthService

  ) { }

  ngOnInit(): void {

    this.registerForm = this.fb.group({

      firstName: ['', [Validators.required, nameValidator]],

      lastName: ['', [Validators.required, nameValidator]],

      email: ['', [Validators.required, Validators.email,

      Validators.pattern(/^[^\s@]+@[^\s@]+\.(com|org|in)$/)]],

      username: ['', [Validators.required, Validators.minLength(3),

      Validators.pattern(/^\w+$/)]],

      password: ['', [Validators.required, passwordValidator]],

      confirmPassword: ['', [Validators.required]]

    }, { validators: passwordMatchValidator });

  }

  get firstName() { return this.registerForm.get('firstName')!; }

  get lastName() { return this.registerForm.get('lastName')!; }

  get email() { return this.registerForm.get('email')!; }

  get username() { return this.registerForm.get('username')!; }

  get password() { return this.registerForm.get('password')!; }

  get confirmPassword() { return this.registerForm.get('confirmPassword')!; }

  get passwordMismatch(): boolean {

    return !!(this.registerForm.errors?.['passwordMismatch'] && this.confirmPassword.touched);

  }

  togglePassword(): void { this.showPassword = !this.showPassword; }

  toggleConfirm(): void { this.showConfirm = !this.showConfirm; }

  onSubmit(): void {

    if (this.registerForm.invalid) {

      this.registerForm.markAllAsTouched();

      return;

    }

    this.isLoading = true;

    this.errorMessage = '';

    // Send full form value — backend needs confirmPassword too

    this.authService.register(this.registerForm.value).subscribe({

      next: (response) => {

        this.isLoading = false;

        // Registration successful — redirect to login

        this.successMessage= 'Your acoount has been created succesfuly!';

        setTimeout(()=>{
          this.router.navigate(['/auth/login']);
        },2000);


      },

      error: (err) => {

        this.isLoading = false;

        if (err.status === 400) {

          this.errorMessage = 'This email is already associated with an existing account.';

        } else if (err.status === 0) {

          this.errorMessage = 'Cannot connect to server. Please try again later.';

        } else {

          this.errorMessage = err.error?.message || 'Registration failed. Please try again.';

        }

      }

    });

  }

}




