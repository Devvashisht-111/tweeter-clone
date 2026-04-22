import { Component, OnInit } from '@angular/core';

import { FormBuilder, FormGroup, Validators } from '@angular/forms';

import { AuthService } from '../auth.service';

@Component({

  selector: 'app-forgot-password',

  templateUrl: './forgot-password.component.html',

  styleUrls: ['./forgot-password.component.css']

})

export class ForgotPasswordComponent implements OnInit {

  form!: FormGroup;

  isLoading = false;

  submitted = false;

  errorMessage = '';

  constructor(private readonly fb: FormBuilder, private readonly authService: AuthService) { }

  ngOnInit(): void {

    this.form =  this.fb.group({

      email: ['', [Validators.required, Validators.email]]

    });

  }

  get email() { return this.form.get('email')!; }

  onSubmit(): void {

    if (this.form.invalid) {

      this.form.markAllAsTouched();

      return;

    }

    this.isLoading = true;

    this.errorMessage = '';

    // Service call will be added later

    this.authService.forgotPassword({email:this.form.value.email}).subscribe({
      next: (response)=>{
        this.isLoading=false;
        this.submitted=true;
      },
      error: (err)=>{
        this.isLoading=false;
        this.errorMessage=err.error?.message || 'Failed to send reset email. Please try again.';
      }
    })

  }

}


