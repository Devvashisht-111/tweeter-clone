import { Component, OnInit } from '@angular/core';

import { FormBuilder, FormGroup, Validators, AbstractControl } from '@angular/forms';

import { ActivatedRoute, Router } from '@angular/router';

import { AuthService } from '../auth.service';

@Component({

  selector: 'app-reset-password',

  templateUrl: './reset-password.component.html',

  styleUrls: ['./reset-password.component.css']

})

export class ResetPasswordComponent implements OnInit {

  form!: FormGroup;

  isLoading = false;

  submitted = false;

  errorMessage = '';

  showPassword = false;

  showConfirmPassword = false;

  token = '';

  constructor(

    private readonly fb: FormBuilder,

    private readonly route: ActivatedRoute,

    private readonly router: Router,

    private readonly authService: AuthService

  ) { }

  ngOnInit(): void {

    this.token = this.route.snapshot.queryParamMap.get('token') || '';

    if (!this.token) {

      this.errorMessage = 'Invalid or missing reset token.';

    }

    this.form = this.fb.group({

      newPassword: ['', [

        Validators.required,

        Validators.minLength(8),

        Validators.maxLength(16),

        Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,16}$/)

      ]],

      confirmPassword: ['', Validators.required]

    }, { validators: this.passwordMatchValidator });

  }

  get newPassword() { return this.form.get('newPassword')!; }

  get confirmPassword() { return this.form.get('confirmPassword')!; }

  passwordMatchValidator(group: AbstractControl): { [key: string]: boolean } | null {

    const newPass = group.get('newPassword')?.value;

    const confirmPass = group.get('confirmPassword')?.value;

    return newPass === confirmPass ? null : { passwordMismatch: true };

  }

  togglePassword(): void { this.showPassword = !this.showPassword; }

  toggleConfirmPassword(): void { this.showConfirmPassword = !this.showConfirmPassword; }

  onSubmit(): void {

    if (this.form.invalid || !this.token) {

      this.form.markAllAsTouched();

      return;

    }

    this.isLoading = true;

    this.errorMessage = '';

    this.authService.resetPassword(this.token, this.form.value.newPassword).subscribe({

      next: (response) => {

        this.isLoading = false;

        this.submitted = true;

        setTimeout(() => this.router.navigate(['/auth/login']), 3000);

      },

      error: (err) => {

        this.isLoading = false;

        if (err.status === 0) {

          this.errorMessage = 'Cannot connect to server. Please try again later.';

        } else {

          this.errorMessage = err.error?.message || 'Failed to reset password. Token may be expired.';

        }

      }

    });

  }

}