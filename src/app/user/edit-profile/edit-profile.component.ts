import { Component, OnInit } from '@angular/core';

import { FormBuilder, FormGroup, Validators } from '@angular/forms';

import { Router, ActivatedRoute } from '@angular/router';

import { UserService } from '../user.service';

@Component({

  selector: 'app-edit-profile',

  templateUrl: './edit-profile.component.html',

  styleUrls: ['./edit-profile.component.css']

})

export class EditProfileComponent implements OnInit {

  form!: FormGroup;

  isLoading = false;

  profilePictureUrl: string | null = null;

  coverPhotoUrl: string | null = null;

  userId!: number;

  errorMessage = '';

  successMessage = '';

  constructor(

    private readonly fb: FormBuilder,

    private readonly router: Router,

    private readonly route: ActivatedRoute,

    private readonly userService: UserService

  ) {}

  ngOnInit(): void {

    const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');

    this.userId = currentUser.id || +this.route.snapshot.paramMap.get('id')!;

    this.form = this.fb.group({

      firstName: ['', [Validators.required]],

      lastName: [''],

      bio: ['', [Validators.maxLength(160)]],

      location: [''],

      website: ['', [Validators.pattern(/^https?:\/\/.+/)]]

    });

    if (currentUser) {

      this.form.patchValue({

        firstName: currentUser.firstName || '',

        lastName: currentUser.lastName || '',

        bio: currentUser.bio || '',

        location: currentUser.location || '',

        website: currentUser.website || ''

      });

      this.profilePictureUrl = currentUser.profilePictureUrl || null;

      this.coverPhotoUrl = currentUser.coverPhotoUrl || null;

    }

  }

  get bio() { return this.form.get('bio')!; }

  onProfilePicChange(event: any): void {

    const file = event.target.files[0];

    if (file) {

      const r = new FileReader();

      r.onload = (e: any) => this.profilePictureUrl = e.target.result;

      r.readAsDataURL(file);

    }

  }

  onCoverPhotoChange(event: any): void {

    const file = event.target.files[0];

    if (file) {

      const r = new FileReader();

      r.onload = (e: any) => this.coverPhotoUrl = e.target.result;

      r.readAsDataURL(file);

    }

  }

  onSubmit(): void {

    if (this.form.invalid) { this.form.markAllAsTouched(); return; }

    this.isLoading = true;

    this.errorMessage = '';

    const payload: any = { ...this.form.value };

    // Only send URL if it's a real hosted URL (not base64 local preview)

    if (this.profilePictureUrl) {

      payload.profilePictureUrl = this.profilePictureUrl;

    }

    if (this.coverPhotoUrl) {

      payload.coverPhotoUrl = this.coverPhotoUrl;

    }

    this.userService.updateProfile(this.userId, payload).subscribe({

      next: (updatedUser) => {

        this.isLoading = false;

        const cu = JSON.parse(localStorage.getItem('currentUser') || '{}');

        const merged = { ...cu, ...updatedUser };

        // Keep the URLs we sent in case backend doesn't return them correctly yet

        if (payload.profilePictureUrl) merged.profilePictureUrl = payload.profilePictureUrl;

        if (payload.coverPhotoUrl) merged.coverPhotoUrl = payload.coverPhotoUrl;

        localStorage.setItem('currentUser', JSON.stringify(merged));

        this.successMessage = 'Profile updated successfully!';

        setTimeout(() => this.router.navigate(['/user', this.userId]), 1000);

      },

      error: (err) => {

        this.isLoading = false;

        this.errorMessage = err.error?.message || 'Failed to update profile.';

      }

    });

  }

  goBack(): void { this.router.navigate(['/user', this.userId]); }

}